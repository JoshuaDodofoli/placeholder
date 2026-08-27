import Wrapper from '@/app/components/Wrapper'
import BookCallButton from '../(components)/BookCallButton'

const Hero = () => {
  return (
    <section id="home" className="min-h-[60svh] lg:min-h-[70svh] xl:min-h-[80svh] flex flex-col justify-between w-full">
      <div className="mt-4 md:mt-8">
        <Wrapper>
          <span className="text-3xl sm:text-4xl xl:text-5xl leading-[0.95] font-space tracking-normal font-bold flex items-center justify-start w-full">
            Placeholder
          </span>
        </Wrapper>
      </div>

      <Wrapper>
        <div className="flex flex-col md:flex-row md:items-end justify-between w-full gap-8 pb-4 md:pb-6">
          <h1 className="text-3xl sm:text-4xl xl:text-5xl leading-[0.95] tracking-normal max-w-[12ch] sm:max-w-[14ch] xl:max-w-2xl font-medium">Filling the gaps for ideas still in progress</h1>
          <div className="flex md:justify-end">
            <BookCallButton />
          </div>
        </div>
      </Wrapper>
    </section>
  )
}

export default Hero
