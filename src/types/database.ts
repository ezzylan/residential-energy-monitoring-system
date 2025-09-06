export type Appliance = {
	id: number;
	name: string;
};

export type EnergySource = {
	id: number;
	name: string;
};

export type Location = {
	id: number;
	name: string;
};

export type Household = {
	DOEID: number;
	TYPEHUQ: number | null;
	BEDROOMS: number | null;
	NCOMBATH: number | null;
	NHAFBATH: number | null;
	NUMFRIG: number | null;
	AGERFRI1: number | null;
	STOVEN: number | null;
	STOVENFUEL: number | null;
	MICRO: number | null;
	AMTMICRO: number | null;
	CWASHER: number | null;
	WASHLOAD: number | null;
	AGECWASH: number | null;
	DRYER: number | null;
	DRYRFUEL: number | null;
	DRYRUSE: number | null;
	AGECDRYER: number | null;
	TVCOLOR: number | null;
	TVONWD1: number | null;
	TVONWE1: number | null;
	DESKTOP: number | null;
	AIRCOND: number | null;
	NUMBERAC: number | null;
	WWACAGE: number | null;
	FUELH2O: number | null;
	WHEATAGE: number | null;
	MORETHAN1H2O: number | null;
	LGTINNUM: number | null;
	KWH: number | null;
	DOLLAREL: number | null;
	CUFEETNG: number | null;
	DOLLARNG: number | null;
	GALLONLP: number | null;
	DOLLARLP: number | null;
	GALLONFO: number | null;
	DOLLARFO: number | null;
};

export type HouseholdAppliance = {
	id: number;
	household_id: number;
	appliance_id: number;
	appliance_amount: string | null;
	appliance_age: string | null;
	appliance_usage: string | null;
	location_id: number | null;
	energy_source_id: number | null;
};

export type HouseholdLocation = {
	id: number;
	household_id: number;
	location_id: number;
	location_amount: number | null;
};
