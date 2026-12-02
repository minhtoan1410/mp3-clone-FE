import type { SongProps } from '@/types/types'
import IconWithTooltip from './IconWithTooltip'
import { cn } from '@/utils'
import { usePlayerStore } from '@/stores/Player'
import useApiQuery from '@/hooks/useApiQuery'
import ThumbnailSkeleton from '@/components/common/ThumbnailSkeleton'

export default function Song({
  id,
  title,
  artistsNames,
  className,
  ...props
}: SongProps & React.ComponentProps<'div'>) {
  const { currentSong, setCurrentSong } = usePlayerStore()
  const { data, isFetching } = useApiQuery({
    endpoint: '/v1/api/songs/{id}/thumbnail',
    method: 'GET',
    apiOptions: { params: { id } },
    useQueryOptions: { refetchOnWindowFocus: false }
  })
  return (
    <div
      className={cn(
        currentSong?.id === id && 'bg-[#ffffff1a]',
        'cursor-pointer shrink-0 w-full min-w-0 flex rounded-md gap-4 items-center h-20 p-2 group text-white hover:bg-[#ffffff1a] select-none',
        className
      )}
      {...props}
    >
      <div
        className='relative w-15 v-15 z-2  shrink-0 overflow-hidden rounded-md text-white'
        onClick={() => setCurrentSong({ id, title, artistsNames })}
      >
        {isFetching ? (
          <ThumbnailSkeleton />
        ) : data ? (
          <img
            src={data.data.thumbnail}
            alt=''
            className='w-15 h-15 object-cover transition rounded-md shrink-0'
            loading='lazy'
          />
        ) : (
          <div>Empty</div>
        )}

        <i
          className={cn(
            'icon absolute w-full h-full flex items-center justify-center inset-0 bg-[#00000040] opacity-0 group-hover:opacity-100 transition-opacity text-2xl',
            currentSong?.id === id && 'opacity-100'
          )}
        >
          {'\u005E'}
        </i>
      </div>

      <div>
        <h2 className=' text-[15px] line-clamp-1 hover:text-[#cd7cfc]'>{title}</h2>

        <div className='text-[#ffffff80] line-clamp-1 text-[13px]'>
          {artistsNames.map((e, index) => {
            return (
              <>
                <span className='hover:text-[#B66CE0] hover:underline'>{e}</span>
                {index < artistsNames.length - 1 && ','}
              </>
            )
          })}
        </div>
      </div>

      <div className='hidden flex-row ml-auto group-hover:flex'>
        <IconWithTooltip icon={'003B'} size={40} tooltipContent='Thêm vào thư viện' />
        <IconWithTooltip icon={'004A'} size={40} tooltipContent='Khác' />
      </div>
    </div>
  )
}
