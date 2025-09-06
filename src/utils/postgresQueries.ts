import sql from "@lib/postgres";
import { getPostgresExecTime } from "@utils/getExecTime";
import type postgres from "postgres";
import type {
	Appliance,
	EnergySource,
	HouseholdAppliance,
	Location,
} from "src/types/database";
import type { QueryPlan } from "src/types/postgres";

async function getHouseholdAppliancesData({
	column,
	id,
}: {
	column: string;
	id: number;
}) {
	const householdAppliances = await sql<
		HouseholdAppliance[]
	>`select * from household_appliances where ${sql(column)} = ${id}`;

	const householdAppliancesQueryPlan = await sql<
		QueryPlan[]
	>`explain analyze select * from household_appliances where ${sql(column)} = ${id}`;

	const execTime = getPostgresExecTime(householdAppliancesQueryPlan);

	return { householdAppliances, execTime };
}

function getAssociatedData(
	householdAppliances: postgres.RowList<HouseholdAppliance[]>
) {
	let households: number[] = [];
	let appliances: string[] = [];
	let locations: string[] = [];
	let energySources: string[] = [];
	let execTime = 0;

	householdAppliances.forEach(async (item) => {
		households.push(item.household_id);

		if (item.appliance_id) {
			const appliancesData = await sql<
				{ name: string }[]
			>`select name from appliances where id = ${item.appliance_id}`;

			appliancesData.forEach((appliance) => {
				appliances.push(appliance.name);
			});

			const appliancesQueryPlan = await sql<
				QueryPlan[]
			>`explain analyze select name from appliances where id = ${item.appliance_id}`;

			execTime += getPostgresExecTime(appliancesQueryPlan);
		}

		if (item.location_id) {
			const locationsData = await sql<
				{ name: string }[]
			>`select name from locations where id = ${item.location_id}`;

			locationsData.forEach((location) => {
				locations.push(location.name);
			});

			const locationsQueryPlan = await sql<
				QueryPlan[]
			>`explain analyze select name from locations where id = ${item.location_id}`;

			execTime += getPostgresExecTime(locationsQueryPlan);
		}

		if (item.energy_source_id) {
			const energySourcesData = await sql<
				{ name: string }[]
			>`select name from energy_sources where id = ${item.energy_source_id}
            `;

			energySourcesData.forEach((energySource) => {
				energySources.push(energySource.name);
			});

			const energySourcesQueryPlan = await sql<
				QueryPlan[]
			>`explain analyze select name from energy_sources where id = ${item.energy_source_id}`;

			execTime += getPostgresExecTime(energySourcesQueryPlan);
		}
	});

	households = [...new Set(households)];
	appliances = [...new Set(appliances)];
	locations = [...new Set(locations)];
	energySources = [...new Set(energySources)];

	return { households, appliances, locations, energySources, execTime };
}

export async function getHouseholdData(searchQuery: string) {
	let execTime = 0;

	// const householdsData = await sql<
	// 	Household[]
	// >`select * from households where DOEID = ${searchQuery}`;

	// const householdsQueryPlan = await sql<
	// 	QueryPlan[]
	// >`explain analyze select * from households where DOEID = ${searchQuery}`;

	// execTime += getPostgresExecTime(householdsQueryPlan);

	const { householdAppliances, execTime: householdAppliancesExecTime } =
		await getHouseholdAppliancesData({
			column: "household_id",
			id: Number(searchQuery),
		});

	execTime += householdAppliancesExecTime;

	const {
		households,
		appliances,
		locations,
		energySources,
		execTime: associatedDataExecTime,
	} = getAssociatedData(householdAppliances);

	execTime += associatedDataExecTime;

	return { households, appliances, locations, energySources, execTime };
}

export async function getApplianceData(searchQuery: string) {
	let execTime = 0;

	const appliancesData = await sql<
		Appliance[]
	>`select * from appliances where name = ${searchQuery}`;

	const appliancesQueryPlan = await sql<
		QueryPlan[]
	>`explain analyze select * from appliances where name = ${searchQuery}`;

	execTime = getPostgresExecTime(appliancesQueryPlan);

	const { householdAppliances, execTime: householdAppliancesExecTime } =
		await getHouseholdAppliancesData({
			column: "appliance_id",
			id: appliancesData[0].id,
		});

	execTime += householdAppliancesExecTime;

	const {
		households,
		appliances,
		locations,
		energySources,
		execTime: associatedDataExecTime,
	} = getAssociatedData(householdAppliances);

	execTime += associatedDataExecTime;

	return { households, appliances, locations, energySources, execTime };
}

export async function getLocationData(searchQuery: string) {
	let execTime = 0;

	const locationsData = await sql<
		Location[]
	>`select * from locations where name = ${searchQuery}`;

	const locationsQueryPlan = await sql<
		QueryPlan[]
	>`explain analyze select * from locations where name = ${searchQuery}`;

	execTime = getPostgresExecTime(locationsQueryPlan);

	const { householdAppliances, execTime: householdAppliancesExecTime } =
		await getHouseholdAppliancesData({
			column: "location_id",
			id: locationsData[0].id,
		});

	execTime += householdAppliancesExecTime;

	const {
		households,
		appliances,
		locations,
		energySources,
		execTime: associatedDataExecTime,
	} = getAssociatedData(householdAppliances);

	execTime += associatedDataExecTime;

	return { households, appliances, locations, energySources, execTime };
}

export async function getEnergySourceData(searchQuery: string) {
	let execTime = 0;

	const energySourcesData = await sql<
		EnergySource[]
	>`select * from energy_sources where name = ${searchQuery}`;

	const energySourcesQueryPlan = await sql<
		QueryPlan[]
	>`explain analyze select * from energy_sources where name = ${searchQuery}`;

	execTime = getPostgresExecTime(energySourcesQueryPlan);

	const { householdAppliances, execTime: householdAppliancesExecTime } =
		await getHouseholdAppliancesData({
			column: "energy_source_id",
			id: energySourcesData[0].id,
		});

	execTime += householdAppliancesExecTime;

	const {
		households,
		appliances,
		locations,
		energySources,
		execTime: associatedDataExecTime,
	} = getAssociatedData(householdAppliances);

	execTime += associatedDataExecTime;

	return { households, appliances, locations, energySources, execTime };
}
