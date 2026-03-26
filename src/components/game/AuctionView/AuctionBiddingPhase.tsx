import { motion } from "framer-motion";
import type { AuctionBiddingPhaseProps } from "./types";

export function AuctionBiddingPhase({
  as2,
  players,
  currentPlayer,
  canBid,
  mustAllIn,
  playerScore,
  minBid,
  bidAmount,
  setBidAmount,
  dispatch,
  t,
}: AuctionBiddingPhaseProps) {
  return (
    <motion.div
      key="bidding"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-4"
    >
      <div className="bg-card rounded-xl p-6 border border-border text-center space-y-2">
        <p className="text-muted-foreground text-sm">
          {t(($) => $["current_highest_bid"])}
        </p>
        <p className="text-4xl font-display text-gold">{as2.highestBid}</p>
        <p className="text-sm text-muted-foreground">
          {t(($) => $["by_player"], {
            name: players[as2.highestBidder].name,
          })}
          {as2.allInPlayers.includes(as2.highestBidder) &&
            ` (${t(($) => $["all_in"]).toUpperCase()})`}
        </p>
      </div>

      {canBid && playerScore >= minBid ? (
        <div className="bg-card rounded-lg p-4 border border-border text-center space-y-3">
          <p
            className={`font-display text-lg player-${as2.currentBidder + 1}-color`}
          >
            {t(($) => $["player_s_turn"], { name: currentPlayer.name })} (
            {t(($) => $["points"]).toLowerCase()}: {playerScore})
          </p>
          {mustAllIn ? (
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                {t(($) => $["all_in"])} {t(($) => $["pass"]).toLowerCase()}
              </p>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={() =>
                    dispatch({
                      type: "AUCTION_BID",
                      amount: playerScore,
                    })
                  }
                  className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-display glow-gold hover:brightness-110"
                >
                  {t(($) => $["all_in"])} ({playerScore})
                </button>
                <button
                  onClick={() => dispatch({ type: "AUCTION_PASS" })}
                  className="bg-secondary text-secondary-foreground px-6 py-3 rounded-lg font-display hover:brightness-110"
                >
                  {t(($) => $["pass"])}
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center gap-2 justify-center">
                <input
                  type="range"
                  min={minBid}
                  max={playerScore}
                  value={Math.min(bidAmount, playerScore)}
                  onChange={(e) => setBidAmount(Number(e.target.value))}
                  className="w-48 accent-primary"
                />
                <span className="text-gold font-display text-xl w-20 text-center">
                  {Math.min(bidAmount, playerScore)}
                </span>
              </div>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={() =>
                    dispatch({
                      type: "AUCTION_BID",
                      amount: Math.min(bidAmount, playerScore),
                    })
                  }
                  className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-display hover:brightness-110"
                >
                  {t(($) => $["bid"])}
                </button>
                <button
                  onClick={() =>
                    dispatch({
                      type: "AUCTION_BID",
                      amount: playerScore,
                    })
                  }
                  className="bg-accent text-accent-foreground px-4 py-3 rounded-lg font-display text-sm hover:brightness-110"
                >
                  {t(($) => $["all_in"])} ({playerScore})
                </button>
                <button
                  onClick={() => dispatch({ type: "AUCTION_PASS" })}
                  className="bg-secondary text-secondary-foreground px-6 py-3 rounded-lg font-display hover:brightness-110"
                >
                  {t(($) => $["pass"])}
                </button>
              </div>
            </div>
          )}
        </div>
      ) : canBid ? (
        <div className="text-center">
          <p className="text-muted-foreground">
            {t(($) => $["cannot_meet_bid"], {
              name: currentPlayer.name,
              amount: minBid,
            })}{" "}
            {t(($) => $["auto_passing"])}...
          </p>
          <button
            onClick={() => dispatch({ type: "AUCTION_PASS" })}
            className="mt-2 bg-secondary text-secondary-foreground px-4 py-2 rounded font-display"
          >
            {t(($) => $["continue"])}
          </button>
        </div>
      ) : null}
    </motion.div>
  );
}
