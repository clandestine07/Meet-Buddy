import MeetingList from '@/components/MeetingList';
import * as React from 'react';

function Upcoming() {
  return (
    <section className='flex size-full flex-col text-white gap-10'>
      <h1 className='text-3xl font-bold'>Upcoming Meetings</h1>
      <MeetingList type='upcoming' />
    </section>
  );
}

export default Upcoming;
