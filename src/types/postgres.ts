export type QueryPlan = {
	"QUERY PLAN": string;
};

export type ResultPostgres = {
	households: number[];
	appliances: string[];
	locations: string[];
	energySources: string[];
	execTime: number;
};
