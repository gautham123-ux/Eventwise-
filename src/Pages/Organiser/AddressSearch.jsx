import  { useEffect, useState } from 'react';
import {  OpenStreetMapProvider } from 'leaflet-geosearch';
import Autosuggest from 'react-autosuggest';

const AddressSearchBar = ({ onAddressSelect },{selected}) => {
  const [value, setValue] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const provider = new OpenStreetMapProvider();

  const getSuggestions = async (value) => {
    try {
      const results = await provider.search({ query: value });
      return results.map(result => ({
        name: result.label,
        lat: result.y,
        lng: result.x
      }));
    } catch (error) {
      console.error('Error searching for address:', error);
      return [];
    }
  };
  useEffect(() => {
    if (selected) {
        setValue(selected);
    }
}, [selected]);

  const handleInputChange = (_, { newValue }) => {
    setValue(newValue);
  };

  const handleSuggestionSelect = (_, { suggestion }) => {
    // Pass the selected address to the parent component
    onAddressSelect(suggestion);
  };

  const handleSuggestionsFetchRequested = async ({ value }) => {
    const suggestions = await getSuggestions(value);
    setSuggestions(suggestions);
  };

  const handleSuggestionsClearRequested = () => {
    setSuggestions([]);
  };

  const getSuggestionValue = (suggestion) => suggestion.name;

  const renderSuggestion = (suggestion) => (
    <div>
      {suggestion.name}
    </div>
  );

  return (
    <Autosuggest
      suggestions={suggestions}
      onSuggestionsFetchRequested={handleSuggestionsFetchRequested}
      onSuggestionsClearRequested={handleSuggestionsClearRequested}
      getSuggestionValue={getSuggestionValue}
      renderSuggestion={renderSuggestion}
      inputProps={{
        placeholder: 'Search for address...',
        value,
        onChange: handleInputChange,
        className:'form-control login-form-control py-3'
      }}
      onSuggestionSelected={handleSuggestionSelect}
    />
  );
};

export default AddressSearchBar;
