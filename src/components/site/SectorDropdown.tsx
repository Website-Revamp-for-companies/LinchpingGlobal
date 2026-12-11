'use client';

import { useState, useRef } from 'react';

interface SectorDropdownProps {
  label: string;
  sectors: string[];
}

export function SectorDropdown({
  label,
  sectors
}: SectorDropdownProps) {
  const [selected, setSelected] = useState('');
  const dropdownRef = useRef<HTMLDetailsElement>(null);

  return (
    <fieldset className="lp-dropdown lp-dropdown--multi">

      <legend className="lp-dropdown__label">
        {label}
      </legend>

      <details
        className="lp-multiselect"
        ref={dropdownRef}
      >
        <summary className="lp-multiselect__trigger">
          <span>
            {selected || 'Select your sector'}
          </span>

          <svg
            className="lp-dropdown__chevron"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              d="m6 9 6 6 6-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </summary>

        <div className="lp-multiselect__options">
          {sectors.map(sector => (
            <label
              key={sector}
              className="lp-multiselect__option"
            >
              <input
                type="radio"
                name="sector"
                value={sector}
                checked={selected === sector}
                onChange={() => {
                  setSelected(sector);

                  if (dropdownRef.current) {
                    dropdownRef.current.open = false;
                    dropdownRef.current
                      .querySelector('summary')
                      ?.focus();
                  }
                }}
              />

              <span>{sector}</span>
            </label>
          ))}
        </div>
      </details>
    </fieldset>
  );
}