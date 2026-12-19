import { useEffect, useState } from 'react';
import axios from 'axios';
import './CurrencySection.scss';

const API_URL = 'https://www.cbr-xml-daily.ru/daily_json.js';
const CURRENCIES = ['USD', 'EUR', 'CAD', 'CNY', 'CHF', 'SGD'];
const UPDATE_INTERVAL_MS = 15 * 60 * 1000;

interface CurrencyRate {
    code: string;
    rate: number | null;
}

interface CbrResponse {
    Valute: Record<string, { Value: number; Nominal: number }>;
}

const getFormattedMoscowDate = () =>
    new Date().toLocaleDateString('ru-RU', {
        timeZone: 'Europe/Moscow',
    });

export const CurrencySection = () => {
    const [rates, setRates] = useState<CurrencyRate[]>(() =>
        CURRENCIES.map((code) => ({ code, rate: null }))
    );
    const [updatedAt, setUpdatedAt] = useState<string>(getFormattedMoscowDate);

    useEffect(() => {
        let isMounted = true;

        const fetchExchangeRates = async () => {
            try {
                const { data } = await axios.get<CbrResponse>(API_URL);
                const valutes = data.Valute;

                if (!isMounted) return;

                setRates(
                    CURRENCIES.map((code) => {
                        const item = valutes[code];
                        return {
                            code,
                            rate: item ? item.Value / item.Nominal : null,
                        };
                    })
                );
                setUpdatedAt(getFormattedMoscowDate());
            } catch (error) {
                console.error('Ошибка загрузки курсов:', error);
                if (isMounted) {
                    setRates(CURRENCIES.map((code) => ({ code, rate: null })));
                }
            }
        };

        fetchExchangeRates();
        const intervalId = setInterval(fetchExchangeRates, UPDATE_INTERVAL_MS);

        return () => {
            isMounted = false;
            clearInterval(intervalId);
        };
    }, []);

    return (
        <section className="currency" aria-labelledby="currencyTitle">
            <div className="container">
                <div className="currency__card">
                    <div className="currency__header">
                        <h2 className="currency__title" id="currencyTitle">
                            Exchange rate in internet bank
                        </h2>
                        <time className="currency__updated">
                            Update every 15 minutes, MSC {updatedAt}
                        </time>
                    </div>

                    <div className="currency__body">
                        <div className="currency__content">
                            <h3 className="currency__subtitle">Currency</h3>
                            <dl className="currency__list">
                                {rates.map(({ code, rate }) => (
                                    <div className="currency__item" key={code}>
                                        <dt className="currency__code">{code}:</dt>
                                        <dd className="currency__value">
                                            {rate !== null ? rate.toFixed(2) : '—'}
                                        </dd>
                                    </div>
                                ))}
                            </dl>

                            {/* TODO: Replace with NavLink or modal when full rates page is added */}
                            <button type="button" className="currency__link">
                                All courses
                            </button>
                        </div>

                        <svg
                            className="currency__icon"
                            viewBox="0 0 64 64"
                            fill="currentColor"
                            aria-hidden="true"
                        >
                            <polygon points="32 8 6 22 58 22" />
                            <rect x="10" y="24" width="44" height="4" />
                            <rect x="14" y="30" width="5" height="18" />
                            <rect x="24" y="30" width="5" height="18" />
                            <rect x="35" y="30" width="5" height="18" />
                            <rect x="45" y="30" width="5" height="18" />
                            <rect x="8" y="50" width="48" height="4" />
                            <rect x="4" y="56" width="56" height="4" />
                        </svg>
                    </div>
                </div>
            </div>
        </section>
    );
};
