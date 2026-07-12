

import Spinner from './Spinner';
import RestaurantmenuCard from './RestaurantmenuCard';
import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import useResturant from '../Utils/useResturant';

const RestaurantMenu = () => {
  const resInfo= useResturant();


  return resInfo == null ? (
  <Spinner />
) : (
  <div className='flex flex-row flex-wrap gap-6 justify-center sm:justify-start px-4 py-6'>
    {
    resInfo.map((res) => (

 <RestaurantmenuCard key={res.id} item={res} />

      
    ))}
  </div>
)


}

export default RestaurantMenu
