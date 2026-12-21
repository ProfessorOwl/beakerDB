var dmcfuncs = (window.dashMantineFunctions = window.dashMantineFunctions || {});
var dmc = window.dash_mantine_components;
var iconify = window.dash_iconify;

var dateParser = function (date, lang) {
    const [year, month, day] = date.split("-")
    const monthInt = parseInt(month, 10) - 1

    if (lang == "de") {
        const months = ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"]
        date = `${day}. ${months[monthInt]} ${year}`
    }

    else {
        const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
        date = `${day} ${months[monthInt]} ${year}`
    }
    return date
}

dmcfuncs.formatNumber = function (value, index, options) {
    const lang = options?.lang || "en"

    if (value === null || value === "") {
        return null
    }

    const s = new Date(value * 1000 + 86400000).toISOString();
    date = dateParser(s.split("T")[0], lang)

    return date;
}

dmcfuncs.chartTooltip = ({ label, payload }, _, options) => {
    const lang = options?.lang || "en";
    const amountLabel = options?.amountLabel || "Amount"

    if (!payload || payload.length === 0) return null;

    const isPredicted = payload[0]?.payload.predicted ?? false

    return React.createElement(
        dmc.Paper,
        {
            px: "md",
            py: "sm",
            withBorder: true,
            shadow: "md",
            radius: "md",
        },
        [
            React.createElement(
                dmc.Text,
                {
                    key: "tooltip-label",
                    fw: 500,
                    mb: 5,
                },
                `${isPredicted ? "(" : ""}${dmcfuncs.formatNumber(label, 0, { lang: lang })}${isPredicted ? ")" : ""}`
            ),
            React.createElement(
                dmc.Grid,
                { columns: 12, gutter: "xs", align: "center" },
                payload.flatMap((item, index) => [
                    React.createElement(
                        dmc.GridCol,
                        { key: `icon-${index}`, span: "content" },
                        React.createElement(iconify.DashIconify, {
                            icon: "mdi:circle",
                            color: item.color,
                            width: 12,
                        })
                    ),
                    React.createElement(
                        dmc.GridCol,
                        { key: `name-${index}`, span: "content" },
                        React.createElement(
                            dmc.Text,
                            { fz: "sm" },
                            amountLabel
                        )
                    ),
                    React.createElement(
                        dmc.GridCol,
                        { key: `value-${index}`, span: "content" },
                        React.createElement(
                            dmc.Text,
                            { fz: "sm", ta: "right" },
                            isPredicted ? `≈ ${item.value}` :
                                item.payload?.unit
                                    ? `${item.value} ${item.payload.unit}`
                                    : item.value
                        )
                    ),
                ])
            ),
        ]
    );
};
