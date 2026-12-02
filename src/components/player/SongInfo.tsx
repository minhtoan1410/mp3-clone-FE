import ThumbnailSkeleton from '@/components/common/ThumbnailSkeleton'
import useApiQuery from '@/hooks/useApiQuery'
import type { SongProps } from '@/types/types'

export default function SongInfo({ id, title, artistsNames }: SongProps) {
  const { data, isFetching } = useApiQuery({
    endpoint: '/v1/api/songs/{id}/thumbnail',
    method: 'GET',
    apiOptions: { params: { id } }
  })
  return (
    <div className='flex w-[30%] min-w-0 select-none'>
      {/* thumbnail */}

      {isFetching ? (
        <ThumbnailSkeleton />
      ) : data ? (
        <img src={data.data.thumbnail} alt='no' className='w-16 h-16 object-cover rounded-md shrink-0' />
      ) : (
        <div>Empty</div>
      )}

      {/* detail */}

      <div className='my-auto marquee-container  whitespace-nowrap overflow-hidden hover-marquee mx-2 min-w-0 w-full mask-[linear-gradient(to_right,rgba(0,0,0,1)_70%,rgba(0,0,0,0)_100%)]'>
        {/* track */}

        <div className='marquee-track '>
          <span className='text-m font-medium mr-12'>{title}</span>

          <span className='text-m font-medium mr-12'>{title}</span>
        </div>

        {/* name */}

        <div className='text-[#ffffff80] text-sm hover:text-[#B66CE0] hover:underline'>{artistsNames}</div>
      </div>
    </div>
  )
}
