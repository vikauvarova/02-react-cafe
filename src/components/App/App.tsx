import styles from "./App.module.css";
import { CafeInfo } from "@/components/CafeInfo/CafeInfo";
import { VoteOptions } from "@/components/VoteOptions/VoteOptions";
import { VoteStats } from "@/components/VoteStats/VoteStats";
import { Notification } from "@/components/Notification/Notification";
import { useState } from "react";
import type { Votes, VoteType } from "@/types/votes";

export function App() {
  const [votes, setVotes] = useState<Votes>({
    good: 0,
    neutral: 0,
    bad: 0,
  });

  const addVote = (type: VoteType) => {
    setVotes((prevVotes) => ({
      ...prevVotes,
      [type]: prevVotes[type] + 1,
    }));
  };

  const resetVotes = () => {
    setVotes({
      good: 0,
      neutral: 0,
      bad: 0,
    });
  };

  const totalVotes = votes.good + votes.neutral + votes.bad;
  const canReset = totalVotes > 0;
  const positiveRate = totalVotes
    ? Math.round((votes.good / totalVotes) * 100)
    : 0;

  return (
    <div className={styles.app}>
      <CafeInfo />
      <VoteOptions onVote={addVote} onReset={resetVotes} canReset={canReset} />
      {canReset ? (
        <VoteStats
          votes={votes}
          totalVotes={totalVotes}
          positiveRate={positiveRate}
        />
      ) : (
        <Notification />
      )}
    </div>
  );
}
