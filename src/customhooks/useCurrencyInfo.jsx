import { useEffect, useState } from "react"


function useCurrencyInfo(currency) {
    const [data, setData] = useState({})

    useEffect(() => {
        if (!currency) return
        const base = currency.toUpperCase()
        // Use open.er-api.com public endpoint and normalize keys to lowercase
        fetch(`https://open.er-api.com/v6/latest/${base}`)
            .then((res) => res.json())
            .then((res) => {
                if (!res || !res.rates) return setData({})
                const lower = Object.fromEntries(
                    Object.entries(res.rates).map(([k, v]) => [k.toLowerCase(), v])
                )
                setData(lower)
            })
            .catch(() => setData({}))
    }, [currency])

    return data
}

export default useCurrencyInfo;