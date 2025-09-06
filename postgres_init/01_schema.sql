-- appliances.csv
CREATE TABLE appliances (
    id INT PRIMARY KEY,
    name TEXT NOT NULL
);

-- energy_sources.csv
CREATE TABLE energy_sources (
    id INT PRIMARY KEY,
    name TEXT NOT NULL
);

-- locations.csv
CREATE TABLE locations (
    id INT PRIMARY KEY,
    name TEXT NOT NULL
);

-- recs2015_public_v4.csv
CREATE TABLE households (
    DOEID INT PRIMARY KEY,
    TYPEHUQ INT,
    BEDROOMS INT,
    NCOMBATH INT,
    NHAFBATH INT,
    NUMFRIG INT,
    AGERFRI1 INT,
    STOVEN INT,
    STOVENFUEL INT,
    MICRO INT,
    AMTMICRO INT,
    CWASHER INT,
    WASHLOAD INT,
    AGECWASH INT,
    DRYER INT,
    DRYRFUEL INT,
    DRYRUSE INT,
    AGECDRYER INT,
    TVCOLOR INT,
    TVONWD1 INT,
    TVONWE1 INT,
    DESKTOP INT,
    AIRCOND INT,
    NUMBERAC INT,
    WWACAGE INT,
    FUELH2O INT,
    WHEATAGE INT,
    MORETHAN1H2O INT,
    LGTINNUM INT,
    KWH NUMERIC,
    DOLLAREL NUMERIC,
    CUFEETNG NUMERIC,
    DOLLARNG NUMERIC,
    GALLONLP NUMERIC,
    DOLLARLP NUMERIC,
    GALLONFO NUMERIC,
    DOLLARFO NUMERIC
);

-- household_appliances.csv
CREATE TABLE household_appliances (
    id INT PRIMARY KEY,
    household_id INT REFERENCES households(doeid),
    appliance_id INT REFERENCES appliances(id),
    appliance_amount TEXT,
    appliance_age TEXT,
    appliance_usage TEXT,
    location_id INT REFERENCES locations(id),
    energy_source_id INT REFERENCES energy_sources(id)
);

-- household_locations.csv
CREATE TABLE household_locations (
    id INT PRIMARY KEY,
    household_id INT REFERENCES households(doeid),
    location_id INT REFERENCES locations(id),
    location_amount INT
);
