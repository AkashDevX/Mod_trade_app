import React, { Component } from "react";
import {
  Alert,
  BackHandler,
  Platform,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import I18n from "react-native-i18n";
import MapView, { Marker } from "react-native-maps";
import styles from "../styles/Styles";

export default class MapMarker extends Component {
  constructor(props) {
    super(props);
    this.marker = null;
    this.state = {
      latitude_no: parseFloat(
        this.props.navigation.state.params.Details.reg_user.lattitude
      ),
      longitude_no: parseFloat(
        this.props.navigation.state.params.Details.reg_user.longitude
      ),
    };
  }

  animateMarker() {
    var newCoordinate = {
      latitude: 6.917744,
      longitude: 79.865128,
      latitudeDelta: 0.012,
      longitudeDelta: 0.012,
    };

    if (Platform.OS === "android") {
      if (this.marker) {
        this.marker.animateMarkerToCoordinate(newCoordinate, 4000); //  number of duration between points
      }
    } else {
      this.state.coordinate.timing(newCoordinate).start();
    }
  }

  componentWillMount() {
    BackHandler.addEventListener("hardwareBackPress", this.onBackPress);
  }

  componentWillUnmount() {
    BackHandler.removeEventListener("hardwareBackPress", this.onBackPress);
  }

  onBackPress = () => {
    this.props.navigation.goBack();
    return true;
  };

  UpdateLocationFunction = () => {
    Alert.alert(
      "",
      I18n.t("loctcomfirmsg"),
      [
        {
          text: "Cancel",
          onPress: () => console.log("Cancel Pressed"),
          style: "cancel",
        },
        {
          text: "OK",
          onPress: () => {
            global.latitude_no = this.state.latitude_no;
            global.longitude_no =  this.state.longitude_no;
            
            this.props.navigation.pop();
            this.props.navigation.state.params.refreshlocation({latitude_no : this.state.latitude_no, longitude_no : this.state.longitude_no});
          },
        },
      ],
      { cancelable: false }
    );
  };

  componentDidMount() {
    this.setState({ isLoading: true });
  }

  render() {
    const keyboardVerticalOffset = Platform.OS === "ios" ? 90 : 0;
    let UserDetails = this.props.navigation.state.params.Details;
    const { navigate } = this.props.navigation;
    return (
      <SafeAreaView>
        <View >
          <MapView
            style={styles.map_Style}
            initialRegion={{
              latitude: parseFloat(
                this.props.navigation.state.params.Details.reg_user.lattitude
              ),
              longitude: parseFloat(
                this.props.navigation.state.params.Details.reg_user.longitude
              ),
              latitudeDelta: 0.0922,
              longitudeDelta: 0.0421,
            }}
          >
            <Marker
              draggable
              coordinate={{
                latitude: parseFloat(
                  this.props.navigation.state.params.Details.reg_user.lattitude
                ),
                longitude: parseFloat(
                  this.props.navigation.state.params.Details.reg_user.longitude
                ),
              }}
              onDragEnd={(e) => {
                this.setState({
                  latitude_no: JSON.stringify(
                    e.nativeEvent.coordinate.latitude
                  ),
                  longitude_no: JSON.stringify(
                    e.nativeEvent.coordinate.longitude
                  ),
                });
              }}
              //title={"Select Place"}
              //description={"This is a description of the marker"}
            />
          </MapView>

        </View>
        <View
         style={styles.btncontainer}
         >
            <TouchableOpacity
              style={styles.MapBtn}
              onPress={this.UpdateLocationFunction}
            >
              <Text style={styles.btn_txt}> {I18n.t("conf_txt")} </Text>
            </TouchableOpacity>
          </View>
      </SafeAreaView>
    );
  }
}
