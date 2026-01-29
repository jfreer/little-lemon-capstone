import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

const Filters = ({ onChange, selections, sections }) => {
  return (
    <View>
      <Text style={styles.subHeading}>Order for delivery!</Text>
      <View style={styles.filtersContainer}>
        {sections.map((section, index) => (
          <TouchableOpacity
            onPress={() => {
              onChange(index);
            }}
            style={{
              flex: 1 / sections.length,
              justifyContent: 'center',
              alignItems: 'center',
              margin: 10,
              padding: 10,
              borderRadius: 16,
              backgroundColor: selections[index] ? '#495E57' : '#d3d3d3',
              borderWidth: 1,
              borderColor: 'white',
            }}>
            <View>
              <Text
                style={{
                  textTransform: 'capitalize',
                  fontWeight: 'bold',
                  color: selections[index] ? 'white' : 'black',
                }}>
                {section}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
      <View style={{ height: 0.5, backgroundColor: 'gray' }} />
    </View>
  );
};

const styles = StyleSheet.create({
  filtersContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    paddingHorizontal: 10,
  },
  subHeading: {
    fontWeight: 'bold',
    fontSize: 16,
    textTransform: 'uppercase',
    paddingHorizontal: 20,
    paddingTop: 10,
  },
});

export default Filters;
