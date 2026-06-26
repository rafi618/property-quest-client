import React from 'react';
import ServiceTopBanner from '../ServiceTopBanner/ServiceTopBanner';
import ServicesProvided from '../ServicesProvided/ServicesProvided';
import ServiceContact from '../ServiceFooter/ServiceFooter';

const Service = () => {
    return (
        <div>
            <ServiceTopBanner></ServiceTopBanner>
            <ServicesProvided></ServicesProvided>
            <ServiceContact></ServiceContact>
        </div>
    );
};

export default Service;