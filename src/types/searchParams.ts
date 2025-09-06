import { z } from "astro:schema";

export const searchParamsSchema = z.object({
	database: z.enum(["Neo4j", "PostgreSQL"]),
	search: z.string().nonempty(),
	filter: z.enum(["Household", "Appliance", "Location", "EnergySource"]),
});

export type SearchParams = z.infer<typeof searchParamsSchema>;
