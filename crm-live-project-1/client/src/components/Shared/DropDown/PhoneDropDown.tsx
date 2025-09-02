import React, { useState } from 'react';
import PhoneInput, { CountryData } from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';

interface PhoneDropDownProps {
  value: string;
  onChange: (value: string, data: CountryData) => void;
  label?: string;
  defaultCountry?: string;
  required?: boolean;
  showValidation?: boolean;
}

const PhoneDropDown: React.FC<PhoneDropDownProps> = ({
  value,
  onChange,
  defaultCountry = 'in',
  required = false,
  showValidation = true,
}) => {
  const [touched, setTouched] = useState(false);

  const isValidPhoneNumber = (phone: string): boolean => {
    const cleaned = phone.replace(/\D/g, '');
    return cleaned.length >= 10;
  };

  const isValid = isValidPhoneNumber(value);

  return (
    <div className="flex flex-col w-[380px] min-w-[350px] rounded-lg">
      <PhoneInput
        country={defaultCountry}
        value={value}
        onChange={(val, data) => {
          onChange(val, data as CountryData); // ✅ Type assertion here
          setTouched(true);
        }}
        inputProps={{
          required,
          name: 'phone',
          onBlur: () => setTouched(true),
        }}
        inputStyle={{
          width: '100%',
          height: '44px',
          borderRadius: '0.5rem',
          borderColor: '#d1d5db',
        }}
        containerStyle={{ width: '100%' }}
        buttonStyle={{
          borderTopLeftRadius: '0.5rem',
          borderBottomLeftRadius: '0.5rem',
        }}
      />

      {!isValid && showValidation && touched && (
        <span className="text-red-500 mt-3 text-sm">
          Please enter a valid phone number
        </span>
      )}
    </div>
  );
};

export default PhoneDropDown;
