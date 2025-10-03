import React, { use } from 'react';
import Card from '../Card/Card';




const PricingOption = ({pricePromise}) => {
     
  const data = use(pricePromise)

  return (
    <div className='grid grid-cols-3 gap-3.5 w-11/12 mx-auto mt-6'>
      {
        data.map(item => <Card key={item.id} item={item}></Card>)
      }
    </div>
  );
};

export default PricingOption;