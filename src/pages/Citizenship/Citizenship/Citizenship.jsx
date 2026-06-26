import React from 'react';
import CitizenshipTopBanner from '../CitizenshipTopBanner/CitizenshipTopBanner';
import PassportBenefits from '../PassportBenefits/PassportBenefits';
import RequiredQualification from '../RequiredQualification/RequiredQualification';
import HowPqtHelps from '../HowPqtHelps/HowPqtHelps';

const Citizenship = () => {
    return (
        <div>
            <CitizenshipTopBanner></CitizenshipTopBanner>
            <PassportBenefits></PassportBenefits>
            <RequiredQualification></RequiredQualification>
            <HowPqtHelps></HowPqtHelps>
        </div>
    );
};

export default Citizenship;