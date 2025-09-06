import type postgres from "postgres";
import type { QueryPlan } from "src/types/postgres";

export function getNeo4jExecTime(text: string) {
	const regex = /\|\s+(\d+\.\d+)\s+\|/;
	const lines = text.split("\n");

	for (const line of lines) {
		const match = line.match(regex);
		if (match && match[1]) {
			return parseFloat(match[1]);
		}
	}

	return 0;
}

export function getPostgresExecTime(rows: postgres.RowList<QueryPlan[]>) {
	const execLine = rows.find((r) =>
		r["QUERY PLAN"].startsWith("Execution Time")
	);
	return execLine
		? parseFloat(
				execLine["QUERY PLAN"]
					.replace("Execution Time: ", "")
					.replace(" ms", "")
			)
		: 0;
}
