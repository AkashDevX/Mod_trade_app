import React, { Component } from "react";
import { Alert, BackHandler, Dimensions, PermissionsAndroid, Platform, SafeAreaView, ScrollView, Text, TouchableOpacity, View } from "react-native";
import I18n from "react-native-i18n";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";
import RNPickerSelect from 'react-native-picker-select';
import Icon from 'react-native-vector-icons/Ionicons';
import { APIUrl } from "../api/APIUrl";
import { pickerSelectStyles } from '../styles/SharedStyles';
import styles from "../styles/Styles";
import Loader from "./Loader";
import { localstor } from "./LocalStore";



const pinColor = 'wheat';
const { width, height } = Dimensions.get('window');
const ASPECT_RATIO = width / height;
const LATITUDE_DELTA = 0.0922;
//const LONGITUDE_DELTA = LATITUDE_DELTA * ASPECT_RATIO;
const LONGITUDE_DELTA = LATITUDE_DELTA * ASPECT_RATIO;

const GEOLOCATION_OPTIONS = {
  enableHighAccuracy: true,
  timeout: 20000,
  maximumAge: 1000,
};
class Search_AI extends React.Component {
  constructor(props) {
    super(props);
    this.mounted = false;
    this.state = {
      selVetrangeId: "",
      isLoading: true,
      PickerHolder: {
        all_data: [{ vetrange_id: "", vetrange_name: "Select" }]
      },
      MarkerHolder: [],
      Islogin: false,
      Lang: null,
      Token: null,
      isConnectedNow: null,
      uniqueValue: 0,
      dropdownview: true,
      mapview: false,
      lastRegion: null,
      initialRegion: {
        latitude: 6.917744,
        longitude: 79.865128,
        //latitudeDelta: 5.0000,
        //longitudeDelta: 5.0000,
        latitudeDelta: 1.4000,
        longitudeDelta: 1.4000,
      }
    };
  }

  getCurrentLocation() {
    Geolocation.getCurrentPosition(
      position => {
        let region = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          latitudeDelta: LATITUDE_DELTA,
          longitudeDelta: LONGITUDE_DELTA
        };
        this.setState({
          initialRegion: region,
          error: null,
          isLoading: false
        });
      },
      error => {
        Alert.alert(I18n.t("loc_msg"), JSON.stringify(error).toString);
        this.props.navigation.goBack();
        this.props.navigation.push("MainScreen");
      },
      GEOLOCATION_OPTIONS
    );
    this.watchID = Geolocation.watchPosition(position => {
      let region = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        latitudeDelta: LATITUDE_DELTA,
        longitudeDelta: LONGITUDE_DELTA,
      };
      this.setState({ lastRegion: region });
    });
  }

  requsetLocationPermission = () => {
    this.mounted = true;
    if (Platform.OS === 'android') {
      PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      ).then(granted => {
        if (granted && this.mounted) {
          this.getCurrentLocation();
        }
      });
    } else {
      this.getCurrentLocation();
    }
  }

  ShowAlertWithDelay = () => {
    setTimeout(() => {
      this.requsetLocationPermission();
      this.receiveToken();
      this.getPickerElement();
    }, 2000);
  };

  goToInitialLocation() {
    let initialRegion = Object.assign({}, this.state.initialRegion);
    initialRegion["latitudeDelta"] = 0.005;
    initialRegion["longitudeDelta"] = 0.01;
    this.mapView.animateToRegion(initialRegion, 3000);
  }


  displayAlert = (msg) => {
    setTimeout(() => {
      Alert.alert(msg);
    }, 200)
  };

  componentDidMount() {
    var that = this;

    var date = new Date().getDate();
    var pre_date = new Date().getDate() - 7;
    var pre_month = new Date().getMonth();
    var month = new Date().getMonth() + 1;
    var year = new Date().getFullYear();
    var nxt_year = new Date().getFullYear() + 1;

    that.setState({
      //date_cr_fr: year + '-' + month + '-' + date,
      date_max_fr: year + '-' + month + '-' + date,
      date_max_to: nxt_year + '-' + month + '-' + date
    });

    const { navigation } = this.props;
    this.focusListener = navigation.addListener(
      "didFocus",
      () => {
        this.setState(({ uniqueValue }) => ({
          uniqueValue: uniqueValue + 1
        }));
        this.receiveLang();
        this.receiveToken();
        this.ShowAlertWithDelay();
      });
  }

  receiveToken() {
    localstor.retrieveItem("userToken").then(result => {
      if (result !== null) {
        this.setState({ Islogin: true, Token: result });
      } else {
        this.setState({ Token: null, isLogin: false });
      }
    });
  }

  saveLang(Sellang) {
    localstor.saveItem("SelLang", Sellang);
  }

  receiveLang() {
    localstor.retrieveItem("SelLang").then(result => {
      if (result !== null) {
        this.setState({ Lang: result });
        I18n.locale = result;
        this.saveLang(result);
      } else {
        this.setState({ Lang: "en" });
      }
    });
  }

  componentWillMount() {
    this.mounted = false;
    this.watchID != null && Geolocation.clearWatch(this.watchID);
    BackHandler.addEventListener(
      "hardwareBackPress",
      this.onBackPress,
    );
  }

  componentWillUnmount() {
    this.focusListener.remove();
    BackHandler.removeEventListener(
      "hardwareBackPress",
      this.onBackPress
    );
  }

  onBackPress = () => {
    this.setState({ mapview: false });
    this.props.navigation.push("MainScreen");
    return true;
  };

  getPickerElement = () => {

    if (this.state.Token !== null) {
      fetch(
        APIUrl.webserviceUrl +
        "/" +
        this.state.Lang +
        "/booking_vetranges",
        {
          headers: {
            Authorization: "Bearer" + " " + this.state.Token,
            Accept: "application/json",
            "Content-Type": "application/json"
          }
        }
      )
        .then(response => response.json())
        .then(responseJson => {
          console.log("last_vetcode : " + responseJson.data.last_vetcode);
          this.setState({
            selVetrangeId: responseJson.data.last_vetcode,
            PickerHolder: responseJson.data,
            isLoading: false
          });
        })
        .catch(error => {
          console.error(error);
        }, 2000);
    }
    else {
      this.props.navigation.push('Login');
    }
  };

  SearchFunction = () => {
    this.setState({ isLoading: true, mapview: false });
    const { selVetrangeId } = this.state;
    if (this.state.Token !== null) {
      if (selVetrangeId !== null) {
        fetch(
          APIUrl.webserviceUrl +
          "/" +
          this.state.Lang +
          "/aiserv_nearme/" + selVetrangeId,
          {
            method: "GET",
            headers: {
              'Authorization': "Bearer" + " " + this.state.Token,
              'Accept': 'application/json',
              'Content-Type': 'application/json',
            }
          }
        )
          .then(response => response.json())
          .then(responseJson => {
            if (responseJson.success == true) {
              this.setState({
                MarkerHolder: responseJson.data,
                mapview: true,
                isLoading: false
              });
            } else {
              this.setState({ isLoading: false });
              this.displayAlert(I18n.t("registered_ai_not"));

            }
          })
          .catch(error => {
            this.setState({ error, isLoading: false });
            console.error(error);
          });
      } else {
        this.displayAlert(I18n.t("dropdown_placeholder"));
      }
    } else {
      this.setState({ isLoading: false });
    }
    this.setState({ isLoading: false });
  };


  saveAi_Name(Ai_Name) {
    localstor.saveItem("Ai_Name", Ai_Name);
  }
  saveAi_Reg_no(Ai_Reg_no) {
    localstor.saveItem("Ai_Reg_no", Ai_Reg_no);
  }
  saveAi_booking_vetcode(Ai_booking_vetcode) {
    localstor.saveItem("Ai_booking_vetcode", Ai_booking_vetcode);
  }
  markerClick(name, reg_no, booking_vetcode) {

    console.log("AI name :" + name)
    this.saveAi_Name(name);
    this.saveAi_Reg_no(reg_no);
    this.saveAi_booking_vetcode(booking_vetcode);
    this.props.navigation.push("Book_AI");

  }

  scrollToInitialPosition = () => {
    this.scrollViewRef.scrollTo({ y: 680 });
  };

  render() {
    const { navigate } = this.props.navigation;
    return (

      this.state.mapview == false ? (
        <View>
          <Loader isLoading={this.state.isLoading} />

          <SafeAreaView>
            <ScrollView
              ref={ref => {
                this.scrollViewRef = ref;
              }}
              onLayout={this.scrollToInitialPosition}
            >
              <View style={styles.MainContainer}>
                <View style={styles.topbox}>
                  <View style={styles.btncontainer}></View>

                  <View style={styles.searchbar}>
                    <Text style={styles.textitem}>
                      {" "}
                      {I18n.t("loca")}
                    </Text>
                    <View style={styles.picker_Style}>
                      <RNPickerSelect
                        placeholder={{ label: I18n.t("dropdown_placeholder"), value: null }}
                        items={this.state.PickerHolder["all_data"].map((item, key) => ({ label: item.vetrange_name, value: item.vetrange_id, key: key }))}
                        onValueChange={(value) =>
                          this.setState({
                            selVetrangeId: value,
                            mapview: false
                          })
                        }
                        value={this.state.selVetrangeId}
                        ref={(el) => {
                          this.productPicker = el;
                        }}
                        InputAccessoryView={this.InputAccessoryView}
                        useNativeAndroidPickerStyle={true}
                        Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                        style={{ ...pickerSelectStyles }}
                      />
                    </View>

                    <TouchableOpacity
                      style={[
                        styles.AllBtn,
                        { marginBottom: "-1%" }
                      ]}
                      onPress={this.SearchFunction}
                    >
                      <Text style={styles.btn_txt}>
                        {I18n.t("submit_btn")}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </ScrollView>
          </SafeAreaView>
        </View>) : (
        <SafeAreaView style={{ flex: 1 }}>
          <Loader isLoading={this.state.isLoading} />
          <MapView
            style={{ flex: 1 }}
            region={this.state.initialRegion}
            followUserLocation={true}
            ref={ref => (this.mapView = ref)}
            zoomEnabled={true}
            showsUserLocation={true}
            provider={PROVIDER_GOOGLE}
          >
            {this.state.MarkerHolder.map((marker, key) => (
              <Marker
                key={key}
                coordinate={{
                  latitude: parseFloat(marker.location_latitude),
                  longitude: parseFloat(marker.location_longitude)
                }}
                pinColor={pinColor}
                onPress={() => this.markerClick(marker.name, marker.ai_regno, this.state.selVetrangeId)}
              >
                <View style={[styles.AllBtn, { padding: 5, flexDirection: 'column', marginLeft: "8%", marginBottom: '8%' }]}>
                  <Text style={[styles.btn_txt_ai, { height: 18 }]}>{marker.name}</Text>
                  <Text style={{ height: 18 }}>{marker.ai_org_type_des}</Text>
                </View>
              </Marker>
            ))}

          </MapView>
        </SafeAreaView>
      )

    );
  }
}


export default Search_AI;
