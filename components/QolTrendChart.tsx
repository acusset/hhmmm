"use client";

import { QOL_ACCEPTABLE_THRESHOLD, QOL_TOTAL_MAX } from "@/lib/qol";
import { Box, useToken } from "@chakra-ui/react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export type TrendPoint = {
  date: string;
  total: number;
};

export function QolTrendChart({ data }: { data: TrendPoint[] }) {
  const [brand] = useToken("colors", ["brand.500"]);

  return (
    <Box h="72" w="full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 8, right: 16, bottom: 0, left: -16 }}
        >
          <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
          <XAxis dataKey="date" fontSize={12} />
          <YAxis domain={[0, QOL_TOTAL_MAX]} fontSize={12} />
          <ReferenceLine
            y={QOL_ACCEPTABLE_THRESHOLD}
            stroke="orange"
            strokeDasharray="4 4"
            label={{
              value: "Acceptable threshold",
              fontSize: 11,
              position: "insideTopLeft",
            }}
          />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="total"
            stroke={brand}
            strokeWidth={2.5}
            dot={{ r: 3 }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </Box>
  );
}
