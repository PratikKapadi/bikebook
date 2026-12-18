export const locateBike = (collection, targetModel) => {
    return collection.find(item => item.model === targetModel);
}
export const locateCity = (collection, targetModel) => {
    return collection.find(item => item.city === targetModel);
}
export const wishlistBike = (collection, targetModel) => {
    return collection.find(item => item.model === targetModel);
}

export const cityName=(cityObject)=>{
    const citys=cityObject.map(city=>city.city)
    return citys.filter((city,index,array)=>array.indexOf(city)===index)
}
export const stateList = (cityObject) => {
    const states = cityObject.map((entry) => entry.state).filter(Boolean);
    return states.filter((state, index, array) => array.indexOf(state) === index);
};
export const citiesByState = (state, cityObject) => {
    return cityObject.filter((entry) => entry.state === state);
};
export const brandList=(bikeObject)=>{
    const brands=bikeObject.map(bike=>bike.brand)
    return brands.filter((brand,index,array)=>array.indexOf(brand)===index)
}

export const convertCurrencyToInt=(currencyString)=> {
    return parseInt(currencyString.replace(/[₹,]/g, ""));
}

export const bikeByBrand=(brand,bikeObject)=>{
    return bikeObject.filter(bike=>bike.brand===brand)
}

export const formatINR = (amount) => {
    const safeAmount = Number.isFinite(amount) ? Math.round(amount) : 0;
    return `₹${safeAmount.toLocaleString("en-IN")}`;
};

export const isElectricBike = (bike) => {
    if (!bike) return false;
    const fuel = (bike.specifications?.Fuel_Type || "").toLowerCase();
    const type = (bike.type || "").toLowerCase();
    return fuel === "electric" || type.includes("electric");
};

export const parseEngineCC = (bike) => {
    const rawEngine = String(bike?.specifications?.Engine || "");
    const match = rawEngine.match(/(\d+(\.\d+)?)\s*cc/i);
    return match ? parseFloat(match[1]) : 0;
};

export const getRoadTaxRate = (bike, cityData) => {
    if (!bike || !cityData) return 0;
    if (isElectricBike(bike)) {
        return cityData.evRoadTaxRate ?? 0;
    }
    const exShowroom = convertCurrencyToInt(bike.price);
    const engineCC = parseEngineCC(bike);

    if (Array.isArray(cityData.roadTaxByCC) && engineCC > 0) {
        const tier = cityData.roadTaxByCC.find((rule) => engineCC <= rule.maxCC);
        return tier ? tier.rate : 10;
    }
    if (Array.isArray(cityData.roadTaxByPrice)) {
        const tier = cityData.roadTaxByPrice.find((rule) => exShowroom <= rule.maxPrice);
        return tier ? tier.rate : 8;
    }
    return 8;
};

export const calculateInsurance5Yr = (bike, includeOwnDamage = false) => {
    const exShowroom = convertCurrencyToInt(bike?.price || "0");
    let thirdParty5Yr = 3851;

    if (isElectricBike(bike)) {
        const rawMotor = String(bike?.specifications?.Engine || "");
        const kwMatch = rawMotor.match(/(\d+(\.\d+)?)\s*kw/i);
        const kw = kwMatch ? parseFloat(kwMatch[1]) : 0;
        if (kw > 20) thirdParty5Yr = 15117;
        else if (kw > 5) thirdParty5Yr = 7365;
        else thirdParty5Yr = 3851;
    } else {
        const cc = parseEngineCC(bike);
        if (cc > 0 && cc <= 75) thirdParty5Yr = 2901;
        else if (cc <= 150) thirdParty5Yr = 3851;
        else if (cc <= 350) thirdParty5Yr = 7365;
        else thirdParty5Yr = 15117;
    }

    const ownDamage1Yr = includeOwnDamage ? Math.round(exShowroom * 0.015) : 0;
    return {
        thirdParty5Yr,
        ownDamage1Yr,
        totalInsurance: thirdParty5Yr + ownDamage1Yr,
    };
};

export const calculateOnRoadBreakdown = (bike, cityData, options = {}) => {
    if (!bike) {
        return {
            exShowroom: 0,
            roadTaxRate: 0,
            roadTax: 0,
            insurance: 0,
            thirdParty5Yr: 0,
            ownDamage1Yr: 0,
            registrationFee: 0,
            smartCardFee: 0,
            hsrpCharges: 0,
            chargerCost: 0,
            totalOnRoad: 0,
            isElectric: false,
        };
    }

    const { includeOwnDamage = false, includeFastCharger = false } = options;
    const electric = isElectricBike(bike);
    const exShowroom = convertCurrencyToInt(bike.price);
    const roadTaxRate = getRoadTaxRate(bike, cityData);
    const roadTax = Math.round((exShowroom * roadTaxRate) / 100);

    const { thirdParty5Yr, ownDamage1Yr, totalInsurance } = calculateInsurance5Yr(
        bike,
        includeOwnDamage
    );

    const registrationFee =
        electric && cityData?.evRegExempt ? 0 : (cityData?.registrationFee ?? 300);
    const smartCardFee =
        electric && cityData?.evRegExempt ? 0 : (cityData?.smartCardFee ?? 200);
    const hsrpCharges = cityData?.hsrpCharges ?? 450;
    const chargerCost = electric && includeFastCharger ? 12500 : 0;

    const totalOnRoad =
        exShowroom +
        roadTax +
        totalInsurance +
        registrationFee +
        smartCardFee +
        hsrpCharges +
        chargerCost;

    return {
        exShowroom,
        roadTaxRate,
        roadTax,
        insurance: totalInsurance,
        thirdParty5Yr,
        ownDamage1Yr,
        registrationFee,
        smartCardFee,
        hsrpCharges,
        chargerCost,
        totalOnRoad,
        isElectric: electric,
    };
};

export const calculateOnRoadEstimate = (bike, cityData) => {
    return calculateOnRoadBreakdown(bike, cityData).totalOnRoad;
};

export const calculateEmi = (principal, annualRatePercent, tenureMonths) => {
    const P = Math.max(0, Number(principal) || 0);
    const n = Math.max(1, Number(tenureMonths) || 1);
    const monthlyRate = (Math.max(0, Number(annualRatePercent) || 0) / 12) / 100;

    if (P === 0) {
        return { monthlyEmi: 0, totalInterest: 0, totalPayable: 0 };
    }
    if (monthlyRate === 0) {
        const monthlyEmi = P / n;
        return { monthlyEmi, totalInterest: 0, totalPayable: P };
    }

    const factor = Math.pow(1 + monthlyRate, n);
    const monthlyEmi = (P * monthlyRate * factor) / (factor - 1);
    const totalPayable = monthlyEmi * n;
    const totalInterest = totalPayable - P;

    return { monthlyEmi, totalInterest, totalPayable };
};
