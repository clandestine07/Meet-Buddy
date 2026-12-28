'use client'
import * as React from 'react'
import {fetchAllCalls} from '@/hooks/fetchAllCalls'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Call, CallRecording } from '@stream-io/video-react-sdk'
import MeetingCard from './MeetingCard'
import Loader from './Loader'
const MeetingList = ({type} : {type: 'upcoming' | 'recordings' | 'ended'}) => {

  const {upcomingCalls, endedCalls, callRecordings, loading} = fetchAllCalls()
  const [recordings, setRecordings] = useState<CallRecording[]>([])
  const router = useRouter()

  const noCallExist = () => {
    switch (type) {
      case "upcoming":
        return 'No upcoming meetings found'
      case "ended":
        return 'No previous call found'
      case "recordings":
        return 'No recordings found'
      default:
        return 'No meetings found'
    }
  }

  useEffect(() => {
    if (type !== 'recordings') return;

    const fetchRecordings = async () => {
      const getCallData = await Promise.all(
        (callRecordings ?? []).map((meeting) =>
          meeting.queryRecordings().catch(() => ({ recordings: [] as CallRecording[] })),
        ),
      );

      const recordings = getCallData
        .filter((call) => call.recordings.length > 0)
        .flatMap((call) => call.recordings);
      setRecordings(recordings);
    };

    fetchRecordings();
  }, [type, callRecordings]);

  if (loading) return <Loader />;

  if (type === 'recordings') {
    if (recordings.length === 0) {
      return <h1 className="text-xl font-bold text-white">{noCallExist()}</h1>;
    }
    return (
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        {recordings.map((recording, index) => (
          <MeetingCard
            key={index}
            title={`Recording · ${new Date(recording.start_time).toLocaleDateString()}`}
            date={new Date(recording.start_time).toLocaleString()}
            icon='/icons/play.svg'
            buttonText='Play recording'
            isPreviousMeeting
            handleClick={() => window.open(recording.url, '_blank')}
          />
        ))}
      </div>
    );
  }

  const calls: Call[] = type === 'upcoming' ? upcomingCalls : endedCalls;

  if (calls.length === 0) {
    return <h1 className="text-xl font-bold text-white">{noCallExist()}</h1>;
  }

  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
      {calls.map((call, index) => (
        <MeetingCard
          key={index}
          title={call.state.custom?.description || 'Instant Meeting'}
          date={call.state.startsAt ? new Date(call.state.startsAt).toLocaleString() : ''}
          icon={type === 'upcoming' ? '/icons/upcoming.svg' : '/icons/previous.svg'}
          buttonText={type === 'upcoming' ? 'Start' : undefined}
          handleClick={type === 'upcoming' ? () => router.push(`/meeting/${call.id}`) : undefined}
        />
      ))}
    </div>
  )
}

export default MeetingList
