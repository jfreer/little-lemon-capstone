import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('little_lemon');

export async function createTable() {
  return await db.execAsync(
          'create table if not exists menu (id integer primary key not null, name text, price text, description text, image text, category text);'
  )
}

export async function getMenuItems() {
  try {
    const x = await db.getAllAsync('select * from menu')
    return x
  } catch (error) {
    Alert.alert(e.message);
    return []
  }
}

export async function saveMenuItems(menuItems) {
  const statement = await db.prepareAsync(
  'INSERT INTO menu (name, price, description, image, category) VALUES ($name, $price, $description, $image, $category)'
);
try {
  for (let i =0; i< menuItems.length; i++) {
    const val = menuItems[i]
await statement.executeAsync({ $name: val.name, $price: val.price, $description: val.description, $image: val.image, $category: val.category });
  }

} finally {
  await statement.finalizeAsync();
}
}

export async function filterByQueryAndCategories(query, activeCategories) {
  console.log('filterByQueryAndCategories', activeCategories)
  const cats = [...activeCategories].join("','")

  const statement = await db.prepareAsync(`select * from menu where category in ('${cats}') AND name like $query`)
  const result = await statement.executeAsync({ $query: `%${query}%`});
  const data = await result.getAllAsync();
  await statement.finalizeAsync();
  return data;
}