import facebookLogo from '../assets/images/icon-facebook.svg'
import twitterLogo from '../assets/images/icon-twitter.svg'
import instagramLogo from '../assets/images/icon-instagram.svg'
import youtubeLogo from '../assets/images/icon-youtube.svg'
import iconUp from '../assets/images/icon-up.svg'
import iconDown from '../assets/images/icon-down.svg'

const networkLogos = {
    Facebook: facebookLogo,
    Twitter: twitterLogo,
    Instagram: instagramLogo,
    YouTube: youtubeLogo
}

const networkColors = {
    Facebook: 'bg-blue-600',
    Twitter: 'bg-blue-500',
    Instagram: 'bg-gradient-to-r from-instagram-start via-instagram-middle to-instagram-end',
    YouTube: 'bg-red-700'
}

export const OverviewCard = ({user, audienceType, audience, network, isUp, today}) => {
    return (
        <article className='bg-navy-50 w-[326px] h-[216px] mb-4 rounded-[5px] overflow-hidden text-center dark:bg-navy-950 hover:brightness-95 cursor-pointer hover:dark:brightness-125'>
            <div className={`${networkColors[network]} h-1 mb-8`}></div>
            <div className='flex items-center place-content-center gap-2 mb-2'>
                <img src={networkLogos[network]} alt={`logo ${network}`} />
                <p className='text-xs text-gray-650 font-bold dark:text-gray-400'>{user}</p>
            </div>
            <p className='text-[56px] font-bold text-gray-950 dark:text-white'>{audience}</p>
            <p className='uppercase tracking-[5px] text-gray-650 text-xs mb-4  dark:text-gray-400'>{audienceType}</p>
            <div className='flex items-center place-content-center gap-1'>
                <img src={isUp ? iconUp : iconDown} alt="icon arrow" />
                <p className={`text-xs font-bold ${isUp ? 'text-green-500' : 'text-red-500'}`}>{today} Today</p>
            </div>
        </article>
    );
};

export const OverviewTodayCard = ({network, statsType, stats, percentage, isUp}) => {
  return (
    <div className='mb-6'>
        <article className='bg-navy-50 w-[326px] h-[116px] rounded-[5px] mx-auto mb-4 hover:brightness-95 cursor-pointer dark:bg-navy-950 hover:dark:brightness-125'>
            <div className='flex items-center justify-between mx-5 pt-5 mb-4'>
                <p className='text-[13px] font-bold text-gray-650 dark:text-gray-400'>{statsType}</p>
                <img src={networkLogos[network]} alt={`logo ${network}`} />
            </div>
            <div className='flex items-baseline-last justify-between mx-5 mb-5'>
                <p className='text-[32px] font-bold dark:text-white'>{stats}</p>
                <div className='flex items-center gap-1'>
                    <img src={isUp ? iconUp : iconDown } alt="icon arrow" />
                    <p className={`text-[12px] font-bold ${isUp ? 'text-green-500' : 'text-red-500'}`}>{percentage}%</p>
                </div>
            </div>
        </article>
    </div>
  );
}