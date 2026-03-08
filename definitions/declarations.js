/**
 * Bulk declare raw sources from the green_logistics_raw dataset.
 * This makes them available for ref() in .sqlx files.
 */

const rawTables = ["raw_orders", "raw_drivers", "raw_vehicles"];

rawTables.forEach((table) => {
  declare({
    database: "nextnovate-green-logistics",
    schema: "green_logistics_raw",
    name: table,
  });
});