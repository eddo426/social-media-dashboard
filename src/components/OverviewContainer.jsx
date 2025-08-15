import data from '../../data/data.json'
import { OverviewCard, OverviewTodayCard } from './OverviewCard';

const convertNumberToK = (number) => {
  if (number > 9999) {
    number /= 1000
    return `${number.toFixed(0)}k`
  }
  return number
}

export const OverviewContainer = () => {

  return (
    <section className='max-w-[1440px] flex flex-wrap gap-x-5 place-content-center relative -top-[44px] left-0 right-0 mx-auto'>
      {
        data.overview.map(object =>
          <OverviewCard
            key={object.id}
            user={object.user}
            audienceType={object.audienceType}
            audience={convertNumberToK(object.audience)}
            network={object.network}
            isUp={object.isUp}
            today={object.today}
          />
        )
      }
    </section>
  );
};

export const OverviewTodayContainer = () => {
  return (
    <section className='relative -top-5'>
      <h2 className=" mx-auto mb-4 text-[28px] font-bold ml-8 text-gray-650 dark:text-white">Overview - Today</h2>
      <div className='max-w-[1440px] flex flex-wrap gap-x-5 place-content-center left-0 right-0 mx-auto'>
        {
          data['overview-today'].map(object =>
            <OverviewTodayCard
              key={object.id}
              network={object.network}
              statsType={object.statsType}
              stats={convertNumberToK(object.stats)}
              percentage={object.percentage}
              isUp={object.isUp}
            />
          )
        }
      </div>
    </section>
  )
}