import React, { useState } from "react";
import { AsyncPaginate } from "react-select-async-paginate";
import { GEO_API_URL, geoApiOptions } from "../../Api";

const Search = ({ onsearchchange }) => {
  const [search, setsearch] = useState(null);

  const loadOptions = (inputvalue) => {
    return fetch(
      `${GEO_API_URL}/cities?minPopulation=1000000&namePrefix=${inputvalue}`,
      geoApiOptions
    )
      .then((response) => response.json())
      .then((response) => {
        return {
          options: response.data.map((city) => {
            return {
              value: `${city.latitude} ${city.longitude}`,
              label: `${city.name} ${city.countryCode}`,
              
            };
          }),
        };
      })
      .catch((err) => console.log(err));
  };

  const handleonchange = (searchdata) => {
    setsearch(searchdata);
    onsearchchange(searchdata);
  };

  return (
    <div>
      <AsyncPaginate
        placeholder="Search for city"
        debounceTimeout={600}
        value={search}
        onChange={handleonchange}
        loadOptions={loadOptions}
      />
    </div>
  );
};

export default Search;
