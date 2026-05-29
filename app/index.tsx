import { Text, View } from "react-native"

// div - View
// p,h1,h2,... Text
//Flexbox is default - web: row, mobile - column
const App = () => {
    // JSX (js xml - html like syntax inside js/ts), TSX
    return(
        <View
            style={{
                // display: "flex"
                flex: 1,
                justifyContent: "center",
                alignItems: "center"
            }}
        >
            <Text>Hello</Text>
            </View>
    )
}

export default App