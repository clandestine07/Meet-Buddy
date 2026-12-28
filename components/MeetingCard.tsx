import Image from 'next/image';
import React from 'react'
import { Button } from './ui/button';

interface MeetingCardProps {
    title?: string;
    link?: string;
    icon?: string;
    date?: string;
    buttonText?: string;
    buttonIcon1?: string;
    isPreviousMeeting?: boolean;
    handleClick?: () => void;
}

const MeetingCard = (
    {title, link, icon, date, buttonText, buttonIcon1, handleClick}: MeetingCardProps
) => {
  return (
    <section className='flex min-h-[258px] w-full flex-col justify-between rounded-md bg-dark-1 px-4 py-6 xl:max-w-[500px]'>
        <div className='flex gap-3'>
            {icon && <Image src={icon} alt='meeting icon' width={28} height={28} />}
        </div>
        <div className='flex flex-col gap-2'>
            <h1 className='text-xl font-bold break-words'>{title}</h1>
            {date && <p className='text-base font-normal'>{date}</p>}
        </div>
        {(buttonText || link) && (
            <div className='flex justify-start'>
                <Button onClick={handleClick} className='rounded bg-blue-600 px-6'>
                    {buttonIcon1 && (
                        <Image src={buttonIcon1} alt='button icon' width={20} height={20} className='mr-2' />
                    )}
                    {buttonText ?? 'Play'}
                </Button>
            </div>
        )}
    </section>
  )
}

export default MeetingCard
