import { Text, View, StyleSheet } from "react-native"

// div - View
// p,h1,h2,... Text
//Flexbox is default - web: row, mobile - column, flexDirections - 4
const App = () => {
    // JSX (js xml - html like syntax inside js/ts), TSX
    return(
        <View style={style.container}>
            <Text style={style.title}>Hello</Text>
            <Text>Hellooo</Text>
            </View>
    )
}

const style = StyleSheet.create({
    container: {
        backgroundColor: "yellow",
        flex: 1, // sampurna parent ge width and height gnnawa
        justifyContent: "center",
        alignItems: "center"

    },
    title: {
        color: "#fff",
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 20 
    },
    yenuli: {}
})

export default App