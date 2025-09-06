-- appliances.csv
COPY appliances (id, name)
FROM '/data/appliances.csv'
DELIMITER ',' CSV HEADER;

-- energy_sources.csv
COPY energy_sources (id, name)
FROM '/data/energy_sources.csv'
DELIMITER ',' CSV HEADER;

-- locations.csv
COPY locations (id, name)
FROM '/data/locations.csv'
DELIMITER ',' CSV HEADER;

-- recs2015_public_v4.csv
COPY households (
    DOEID,TYPEHUQ,BEDROOMS,NCOMBATH,NHAFBATH,NUMFRIG,AGERFRI1,STOVEN,STOVENFUEL,
    MICRO,AMTMICRO,CWASHER,WASHLOAD,AGECWASH,DRYER,DRYRFUEL,DRYRUSE,AGECDRYER,
    TVCOLOR,TVONWD1,TVONWE1,DESKTOP,AIRCOND,NUMBERAC,WWACAGE,FUELH2O,WHEATAGE,
    MORETHAN1H2O,LGTINNUM,KWH,DOLLAREL,CUFEETNG,DOLLARNG,GALLONLP,DOLLARLP,GALLONFO,DOLLARFO
)
FROM '/data/recs2015_public_v4.csv'
DELIMITER ',' CSV HEADER;

-- household_appliances.csv
COPY household_appliances (id, household_id, appliance_id, appliance_amount, appliance_age, appliance_usage, location_id, energy_source_id)
FROM '/data/household_appliances.csv'
DELIMITER ',' CSV HEADER;

-- household_locations.csv
COPY household_locations (id, household_id, location_id, location_amount)
FROM '/data/household_locations.csv'
DELIMITER ',' CSV HEADER;
