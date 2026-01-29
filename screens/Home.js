import { useEffect, useState, useCallback, useMemo } from 'react';
import {
  Text,
  View,
  StyleSheet,
  FlatList,
  StatusBar,
  Image,
  Alert,
} from 'react-native';
import { Searchbar } from 'react-native-paper';
import debounce from 'lodash.debounce';
import {
  createTable,
  getMenuItems,
  saveMenuItems,
  filterByQueryAndCategories,
} from '../database';
import Filters from '../components/Filters';
import Banner from '../components/Banner';
import {
  getSectionListData,
  useUpdateEffect,
  SECTION_LIST_MOCK_DATA,
} from '../utils';

const API_URL =
  'https://raw.githubusercontent.com/Meta-Mobile-Developer-PC/Working-With-Data-API/main/capstone.json';
const getImageURL = (imageFileName) =>
  `https://github.com/Meta-Mobile-Developer-PC/Working-With-Data-API/blob/main/images/${imageFileName}?raw=true`;
const sections = ['starters', 'mains', 'desserts'];
const Separator = () => <View style={{ height: 0.5, backgroundColor: 'gray' }} />


const Item = ({ name, price, description, image, category }) => (
  <View style={styles.item}>
    <View style={styles.text}>
      <Text style={styles.title}>{name}</Text>
      <Text style={styles.description} numberOfLines={2} ellipsizeMode={'tail'}>{description}</Text>
      <Text style={styles.price}>${price}</Text>
    </View>
    <Image
      style={styles.tinyLogo}
      source={{
        uri: getImageURL(image),
      }}
    />
  </View>
);

export default function Home() {
  const [data, setData] = useState([]);
  const [searchBarText, setSearchBarText] = useState('');
  const [query, setQuery] = useState('');
  const [filterSelections, setFilterSelections] = useState(
    sections.map(() => false)
  );

  const fetchData = async () => {
    try {
      const response = await fetch(API_URL);
      const json = await response.json();
      console.log(json.menu);
      return json.menu;
    } catch (error) {
      Alert.alert(e.message);
      return [];
    }
  };

  useEffect(() => {
    (async () => {
      try {
        await createTable();
        let menuItems = await getMenuItems();

        // The application only fetches the menu data once from a remote URL
        // and then stores it into a SQLite database.
        // After that, every application restart loads the menu from the database
        if (!menuItems.length) {
          console.log('No data - refetching');
          menuItems = await fetchData();
          await saveMenuItems(menuItems);
        } else {
          console.log('Data found in db');
        }

        // const sectionListData = getSectionListData(menuItems);
        setData(menuItems);
      } catch (e) {
        // Handle error
        Alert.alert(e.message);
      }
    })();
  }, []);

  useUpdateEffect(() => {

    (async () => {
      console.log('updating!')
      const activeCategories = sections.filter((s, i) => {
        // If all filters are deselected, all categories are active
        if (filterSelections.every((item) => item === false)) {
          return true;
        }
        return filterSelections[i];
      });
      try {
        const menuItems = await filterByQueryAndCategories(
          query,
          activeCategories
        );
        // const sectionListData = getSectionListData(menuItems);
        setData(menuItems);
      } catch (e) {
        Alert.alert(e.message);
      }
    })();
  }, [filterSelections, query]);

  const lookup = useCallback((q) => {
    setQuery(q);
  }, []);

  const debouncedLookup = useMemo(() => debounce(lookup, 500), [lookup]);

  const handleSearchChange = (text) => {
    console.log('handleSearchChange');
    setSearchBarText(text);
    debouncedLookup(text);
  };

  const handleFiltersChange = async (index) => {
    console.log('handleFiltersChange');
    const arrayCopy = [...filterSelections];
    arrayCopy[index] = !filterSelections[index];
    setFilterSelections(arrayCopy);
  };

  return (
    <View style={styles.container}>
      <Banner />
      <View style={styles.searchBarContainer}>
        <Searchbar
          placeholder="Search"
          onChangeText={handleSearchChange}
          value={searchBarText}
          style={styles.searchBar}
          elevation={0}
        />
      </View>
      <Filters
        selections={filterSelections}
        onChange={handleFiltersChange}
        sections={sections}
      />
      <FlatList
        data={data}
        ItemSeparatorComponent={Separator}
        // style={styles.sectionList}
        // sections={data}
        // keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Item
            name={item.name}
            price={item.price}
            description={item.description}
            image={item.image}
            category={item.category}
          />
        )}
        // renderSectionHeader={({ section: { title } }) => (
        //   <Text style={styles.header}>{title}</Text>
        // )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  searchBarContainer: {
    backgroundColor: '#495E57',
    paddingHorizontal: 10
  },
  searchBar: {
    marginHorizontal: 10,
    marginBottom: 20,
    shadowRadius: 0,
    shadowOpacity: 0,
  },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  text: {
    flex: 0,
    maxWidth: '300',
  },
  header: {
    fontSize: 24,
    paddingVertical: 8,
    color: '#FBDABB',
    backgroundColor: '#495E57',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'black',
  },
    description: {
    fontSize: 14,
    color: 'gray',
    paddingTop: 5,
    paddingBottom: 5
  },
    price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'gray',
  },
    tinyLogo: {
    width: 70,
    height: 70,
  },
});
