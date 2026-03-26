import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";
import type { PlayerAgg } from "./types";

interface LeaderboardTableProps {
  aggregates: PlayerAgg[];
  t: ReturnType<typeof import("react-i18next").useTranslation>["t"];
}

export function LeaderboardTable({ aggregates, t }: LeaderboardTableProps) {
  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden">
      <h2 className="font-display text-xl text-foreground p-4 pb-2">
        {t(($) => $["leaderboard"])}
      </h2>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>#</TableHead>
            <TableHead>
              {t(($) => $["enter_name"]).replace("...", "")}
            </TableHead>
            <TableHead className="text-center">
              {t(($) => $["games_played"])}
            </TableHead>
            <TableHead className="text-center">
              {t(($) => $["games_won"])}
            </TableHead>
            <TableHead className="text-center">
              {t(($) => $["avg_score"])}
            </TableHead>
            <TableHead className="text-center">
              {t(($) => $["best_score"])}
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {aggregates.map((p, i) => (
            <TableRow key={p.name}>
              <TableCell className="font-bold text-muted-foreground">
                {i + 1}
              </TableCell>
              <TableCell className="font-bold text-foreground">
                {p.name}
              </TableCell>
              <TableCell className="text-center">{p.played}</TableCell>
              <TableCell className="text-center text-gold font-bold">
                {p.wins}
              </TableCell>
              <TableCell className="text-center">
                {Math.round(p.totalScore / p.played)}
              </TableCell>
              <TableCell className="text-center">{p.bestScore}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
