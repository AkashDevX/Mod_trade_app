import React, { Component } from "react";
import {
  Alert,
  BackHandler,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import I18n from "react-native-i18n";
import RNPickerSelect from "react-native-picker-select";
import Icon from "react-native-vector-icons/Ionicons";
import { APIUrl } from "../api/APIUrl";
import { pickerSelectStyles } from "../styles/SharedStyles";
import styles from "../styles/Styles";
import Loader from "./Loader";
import { localstor } from "./LocalStore";

export default class EditProfile extends Component {
  constructor(props) {
    super(props);
    this.state = {
      latitude: null,
      longitude: null,
      isShow: false,
      error: null,
      IdHolder: "",
      isLoading: true,
      PickerHolder: {
        province: [{ id: "", value: "Select" }],
        distric: [{ id: "", value: "Select" }],
        product: [{ id: "", value: "Select" }],
        adtype: [{ id: "", value: "Select" }],
      },
      OtherHolder: {
        id_type: [{ val_id: "", val_des: "Select" }],
        gender: [{ val_id: "", val_des: "Select" }],
        ai_type: [{ val_id: "", val_des: "Select" }],
        language: [{ val_id: "", val_des: "Select" }],
        engagSvc: [{ type_code: "", engd_svc: "Select" }],
      },
      DistrictHolder: [],
      VetRangeHolder: null,
      Province: "",
      Gender: "",
      District: "",
      LangHolder: "",
      auth_token: "",
      UserPassword: "",
      ConUserPassword: "",
      Address1: "",
      Address2: "",
      Address3: "",
      Lang: null,
      pwShow: true,
      CpwShow: true,
      iconStyle: "ios-eye-off",
      iconStyle_C: "ios-eye-off",
      checked: false,
      AiTecStatus: false,
      UserEmail: "",
      vetItems: [],
      selectedVetItems: [],
      chk_agree: false,
      Token: null,
      regno: null,
      user_firstname: null,
      user_lastname: null,
      user_shortname: null,
      type_of_id: null,
      person_id: null,
      address_line_1: null,
      address_line_2: null,
      address_line_3: null,
      dist_id: null,
      dist_name: null,
      postcode: null,
      mobile_no_1: null,
      mobile_no_2: null,
      email_address: null,
      preferred_lang: null,
      gender: null,
      longitude: null,
      lattitude: null,
    };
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

  componentDidMount() {
    this.setState({ isLoading: true });
    this.receiveToken();
    this.receiveLang();

    this.setState({
      regno: this.props.navigation.state.params.Details.reg_user.regno,
      user_firstname: this.props.navigation.state.params.Details.reg_user
        .user_firstname,
      user_lastname: this.props.navigation.state.params.Details.reg_user
        .user_lastname,
      user_shortname: this.props.navigation.state.params.Details.reg_user
        .user_shortname,
      type_of_id: this.props.navigation.state.params.Details.reg_user
        .type_of_id,
      person_id: this.props.navigation.state.params.Details.reg_user.person_id,
      address_line_1: this.props.navigation.state.params.Details.reg_user
        .address_line_1,
      address_line_2: this.props.navigation.state.params.Details.reg_user
        .address_line_2,
      address_line_3: this.props.navigation.state.params.Details.reg_user
        .address_line_3,
      dist_name: this.props.navigation.state.params.Details.reg_user.dist_name,
      postcode: this.props.navigation.state.params.Details.reg_user.postcode,
      mobile_no_1: this.props.navigation.state.params.Details.reg_user
        .mobile_no_1,
      mobile_no_2: this.props.navigation.state.params.Details.reg_user
        .mobile_no_2,
      email_address: this.props.navigation.state.params.Details.reg_user
        .email_address,
      preferred_lang: this.props.navigation.state.params.Details.reg_user
        .preferred_lang,
      longitude: this.props.navigation.state.params.Details.reg_user.longitude,
      lattitude: this.props.navigation.state.params.Details.reg_user.lattitude,
    });

    /*setTimeout(() => {
      this.refreshlocation();
    }, 100);*/

    this.ShowAlertWithDelay();
  }

  receiveToken() {
    localstor.retrieveItem("userToken").then((result) => {
      if (result !== null) {
        this.setState({ Token: result, isLogin: true });
      } else {
        this.setState({ Token: "", isLogin: false });
      }
    });
  }

  ShowAlertWithDelay = () => {
    setTimeout(() => {
      this.getPickerElement();
      this.getOtherPickerElement();
    }, 5500);
  };

  getPickerElement = () => {
    fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/searchdropdown", {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    })
      .then((response) => response.json())
      .then((responseJson) => {
        this.setState({
          PickerHolder: responseJson.data,
          isLoading: false,
        });
      })
      .catch((error) => {
        console.error(error);
      });
  };

  getOtherPickerElement = () => {
    fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/registerdropdown", {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    })
      .then((response) => response.json())
      .then((responseJson) => {
        this.setState({
          OtherHolder: responseJson.data,
          isLoading: false,
        });
      })
      .catch((error) => {
        console.error(error);
      });
  };

  refreshlocation = data => {
    this.setState({
      lattitude: data.latitude_no,
      longitude: data.longitude_no,
    });
  };

  receiveLang() {
    localstor.retrieveItem("SelLang").then((result) => {
      if (result !== null) {
        this.setState({ Lang: result });
      } else {
        this.setState({ Lang: "en" });
      }
    });
  }

  removeIsShow() {
    this.state.isShow = false;
  }

  showMessge() {
    if ((this.state.isShow = true)) {
      Alert.alert("Message");
      this.removeIsShow();
    }
  }

  UpdateProfileFunction = () => {
    /*
    console.log(global.latitude_no);
    console.log(global.longitude_no);
    console.log(this.state.user_firstname);
    */

    this.setState({
      isLoading: true,
    });

    if (global.longitude_no == null) {
      global.longitude_no = this.props.navigation.state.params.Details.reg_user.longitude;
      global.latitude_no = this.props.navigation.state.params.Details.reg_user.lattitude;
    }

    fetch(
      APIUrl.webserviceUrl + "/" + this.state.Lang + "/change_myprofile_info",
      {
        method: "POST",
        headers: {
          Authorization: "Bearer" + " " + this.state.Token,
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          regno: this.state.regno,
          user_firstname: this.state.user_firstname,
          user_lastname: this.state.user_lastname,
          user_shortname: this.state.user_shortname,
          address_line_1: this.state.address_line_1,
          address_line_2: this.state.address_line_2,
          address_line_3: this.state.address_line_3,
          postcode: this.state.postcode,
          longitude: this.state.longitude,
          lattitude: this.state.lattitude,
          mobile_no_1: this.state.mobile_no_1,
          mobile_no_2: this.state.mobile_no_2,
          email_address: this.state.email_address,
          preferred_lang: this.state.preferred_lang,
          type_of_id: this.state.type_of_id,
          person_id: this.state.person_id,
        }),
      }
    )
      .then((response) => response.json())
      .then((responseJson) => {
        if (responseJson.success == true) {
          //this.props.navigation.goBack();
          this.setState({
            isLoading: false,
          });
          this.props.navigation.push("MainScreen");
          Alert.alert("", responseJson.message);
          Keyboard.dismiss();
        } else {
          this.setState({
            isLoading: false,
          });
          if (responseJson.errors.user_firstname) {
            Alert.alert(responseJson.errors.user_firstname.toString());
          } else if (responseJson.errors.user_lastname) {
            Alert.alert(responseJson.errors.user_lastname.toString());
          } else if (responseJson.errors.user_shortname) {
            Alert.alert(responseJson.errors.user_shortname.toString());
          } else if (responseJson.errors.address_line_1) {
            Alert.alert(responseJson.errors.address_line_1.toString());
          } else if (responseJson.errors.longitude) {
            Alert.alert(responseJson.errors.longitude.toString());
          } else if (responseJson.errors.lattitude) {
            Alert.alert(responseJson.errors.lattitude.toString());
          } else if (responseJson.errors.mobile_no_1) {
            Alert.alert(responseJson.errors.mobile_no_1.toString());
          } else if (responseJson.errors.preferred_lang) {
            Alert.alert(responseJson.errors.preferred_lang.toString());
          } else if (responseJson.errors.type_of_id) {
            Alert.alert(responseJson.errors.type_of_id.toString());
          } else if (responseJson.errors.person_id) {
            Alert.alert(responseJson.errors.person_id.toString());
          } else {
            Alert.alert(I18n.t("alrt_req_fied"));
          }
          Keyboard.dismiss();
        }
      })
      .catch((error) => {
        console.error(error);
      });
  };

  render() {
    const keyboardVerticalOffset = Platform.OS === "ios" ? 90 : 0;
    let UserDetails = this.props.navigation.state.params.Details;
    const { navigate } = this.props.navigation;
    return (
      <View>
        <Loader isLoading={this.state.isLoading} />
        <SafeAreaView>
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : null}
            keyboardVerticalOffset={keyboardVerticalOffset}
          >
            <ScrollView>
              <View style={styles.mainScreenBox}>
                <View>
                  <Text style={styles.textitem}>{I18n.t("f_name")} *</Text>
                  <TextInput
                    style={styles.txtinput}
                    value={this.state.user_firstname}
                    onChangeText={(TextInputValue) =>
                      this.setState({ user_firstname: TextInputValue })
                    }
                    placeholder={I18n.t("f_name")}
                    placeholderTextColor="#6F6E6E"
                    maxLength={40}
                  />
                </View>
                <View>
                  <Text style={styles.textitem}>{I18n.t("l_name")} </Text>
                  <TextInput
                    style={styles.txtinput}
                    value={this.state.user_lastname}
                    onChangeText={(TextInputValue) =>
                      this.setState({ user_lastname: TextInputValue })
                    }
                    placeholder={I18n.t("l_name")}
                    placeholderTextColor="#6F6E6E"
                    maxLength={40}
                  />
                </View>
                <View>
                  <Text style={styles.textitem}>{I18n.t("s_name")} *</Text>
                  <TextInput
                    style={styles.txtinput}
                    value={this.state.user_shortname}
                    onChangeText={(TextInputValue) =>
                      this.setState({ user_shortname: TextInputValue })
                    }
                    placeholder={I18n.t("s_name")}
                    placeholderTextColor="#6F6E6E"
                    autoCorrect={false}
                    maxLength={8}
                  />
                </View>

                <View
                  style={{
                    flex: 1,
                    flexDirection: "row",
                    flexWrap: "wrap",
                    alignItems: "flex-start",
                  }}
                >
                  <View style={{ width: "50%", paddingRight: "1%" }}>
                    <Text style={styles.textitem}> {I18n.t("id_type")} *</Text>
                    <View style={styles.picker_Style}>
                      <RNPickerSelect
                        placeholder={{
                          label: I18n.t("dropdown_placeholder"),
                          value: null,
                        }}
                        items={this.state.OtherHolder["id_type"].map(
                          (item, key) => ({
                            label: item.val_des,
                            value: item.val_id,
                            key: key,
                          })
                        )}
                        onValueChange={(value) =>
                          this.setState({ type_of_id: value })
                        }
                        value={this.state.type_of_id}
                        ref={(el) => {
                          this.idTypePicker = el;
                        }}
                        InputAccessoryView={this.InputAccessoryView}
                        useNativeAndroidPickerStyle={true}
                        Icon={() => (
                          <Icon
                            style={styles.pickerDropIcon}
                            name={"md-arrow-dropdown"}
                          />
                        )}
                        style={{ ...pickerSelectStyles }}
                      />
                    </View>
                  </View>
                  <View style={{ width: "50%", paddingLeft: "1%" }}>
                    <Text style={styles.textitem}>{I18n.t("id_no")} *</Text>
                    <TextInput
                      style={styles.txtinput}
                      value={this.state.person_id}
                      onChangeText={(TextInputValue) =>
                        this.setState({ person_id: TextInputValue })
                      }
                      placeholder={I18n.t("id_no")}
                      placeholderTextColor="#6F6E6E"
                      autoCorrect={false}
                      maxLength={15}
                    />
                  </View>
                </View>

                <View>
                  <Text style={styles.textitem}>{I18n.t("address")} *</Text>
                  <TextInput
                    style={[styles.txtinput, { marginBottom: "1%" }]}
                    value={this.state.address_line_1}
                    onChangeText={(TextInputValue) =>
                      this.setState({ address_line_1: TextInputValue })
                    }
                    placeholder={I18n.t("address1")}
                    placeholderTextColor="#6F6E6E"
                    autoCorrect={false}
                    maxLength={30}
                  />
                  <TextInput
                    style={[styles.txtinput, { marginBottom: "1%" }]}
                    value={this.state.address_line_2}
                    onChangeText={(TextInputValue) =>
                      this.setState({ address_line_2: TextInputValue })
                    }
                    placeholder={I18n.t("address2")}
                    placeholderTextColor="#6F6E6E"
                    autoCorrect={false}
                    maxLength={30}
                  />
                  <TextInput
                    style={styles.txtinput}
                    value={this.state.address_line_3}
                    onChangeText={(TextInputValue) =>
                      this.setState({ address_line_3: TextInputValue })
                    }
                    placeholder={I18n.t("address3")}
                    placeholderTextColor="#6F6E6E"
                    autoCorrect={false}
                    maxLength={30}
                  />
                </View>

                <View
                  style={{
                    flex: 1,
                    flexDirection: "row",
                    flexWrap: "wrap",
                    alignItems: "flex-start",
                  }}
                >
                  <View style={{ width: "50%", paddingRight: "1%" }}>
                    <View>
                      <Text style={styles.textitem}> {I18n.t("district")}</Text>
                      <TextInput
                        style={styles.txtinput}
                        placeholderTextColor="#6F6E6E"
                        editable={false}
                        selectTextOnFocus={false}
                        defaultValue={UserDetails.reg_user.dist_name}
                        maxLength={40}
                      />
                    </View>
                  </View>
                  <View style={{ width: "50%", paddingLeft: "1%" }}>
                    <View>
                      <Text style={styles.textitem}>{I18n.t("post_code")}</Text>
                      <TextInput
                        style={styles.txtinput}
                        value={this.state.postcode}
                        onChangeText={(TextInputValue) =>
                          this.setState({ postcode: TextInputValue })
                        }
                        placeholder={I18n.t("post_code")}
                        placeholderTextColor="#6F6E6E"
                        autoCorrect={false}
                        maxLength={7}
                      />
                    </View>
                  </View>
                </View>

                <View
                  style={{
                    flex: 1,
                    flexDirection: "row",
                    flexWrap: "wrap",
                    alignItems: "flex-start",
                  }}
                >
                  <View style={{ width: "50%", paddingRight: "1%" }}>
                    <View>
                      <Text style={styles.textitem}>
                        {I18n.t("mob_no_1")} *
                      </Text>
                      <TextInput
                        style={styles.txtinput}
                        keyboardType="numeric"
                        value={this.state.mobile_no_1}
                        onChangeText={(TextInputValue) =>
                          this.setState({ mobile_no_1: TextInputValue })
                        }
                        placeholder={I18n.t("mob_no_1")}
                        placeholderTextColor="#6F6E6E"
                        autoCorrect={false}
                        maxLength={10}
                      />
                    </View>
                  </View>
                  <View style={{ width: "50%", paddingLeft: "1%" }}>
                    <View>
                      <Text style={styles.textitem}>{I18n.t("mob_no_2")}</Text>
                      <TextInput
                        style={styles.txtinput}
                        keyboardType="numeric"
                        value={this.state.mobile_no_2}
                        onChangeText={(TextInputValue) =>
                          this.setState({ mobile_no_2: TextInputValue })
                        }
                        placeholder={I18n.t("mob_no_2")}
                        placeholderTextColor="#6F6E6E"
                        autoCorrect={false}
                        maxLength={10}
                      />
                    </View>
                  </View>
                </View>

                <View>
                  <Text style={styles.textitem}>{I18n.t("email")}</Text>
                  <TextInput
                    style={styles.txtinput}
                    value={this.state.email_address}
                    onChangeText={(TextInputValue) =>
                      this.setState({ email_address: TextInputValue })
                    }
                    placeholder={I18n.t("email")}
                    placeholderTextColor="#6F6E6E"
                    autoCorrect={false}
                    maxLength={35}
                  />
                </View>

                <View>
                  <Text style={styles.textitem}> {I18n.t("language")} *</Text>
                  <View style={styles.picker_Style}>
                    <RNPickerSelect
                      placeholder={{
                        label: I18n.t("dropdown_placeholder"),
                        value: null,
                      }}
                      items={this.state.OtherHolder["language"].map(
                        (item, key) => ({
                          label: item.val_des,
                          value: item.val_id,
                          key: key,
                        })
                      )}
                      onValueChange={(value) =>
                        this.setState({ preferred_lang: value })
                      }
                      value={this.state.preferred_lang}
                      ref={(el) => {
                        this.languagePicker = el;
                      }}
                      InputAccessoryView={this.InputAccessoryView}
                      useNativeAndroidPickerStyle={true}
                      Icon={() => (
                        <Icon
                          style={styles.pickerDropIcon}
                          name={"md-arrow-dropdown"}
                        />
                      )}
                      style={{ ...pickerSelectStyles }}
                    />
                  </View>
                </View>

                <View>
                <Text style={{ paddingTop:10,paddingLeft:8,paddingBottom:0,color: "#696969",fontSize: 17,}}>{I18n.t("loca")}</Text>
                  <View
                    style={{
                      flex: 1,
                      flexDirection: "row",
                      flexWrap: "wrap",
                      alignItems: "flex-start",
                    }}
                  >
                    <View style={{ width: "50%", paddingRight: "1%" }}>
                      <View>
                        <Text style={{ paddingLeft:4,color: "#696969",fontSize: 17,}}>
                          {" "}
                          {I18n.t("latitude")}
                        </Text>
                        <TextInput
                          style={styles.txtinput}
                          value={this.state.lattitude}
                          onChangeText={(TextInputValue) =>
                            this.setState({ lattitude: TextInputValue })
                          }
                          placeholderTextColor="#6F6E6E"
                          autoCorrect={false}
                        />
                      </View>
                    </View>
                    <View style={{ width: "50%", paddingLeft: "1%" }}>
                      <View>
                        <Text style={{ paddingLeft:5,color: "#696969",fontSize: 17,}}>
                          {I18n.t("longitude")}
                        </Text>
                        <TextInput
                          style={styles.txtinput}
                          value={this.state.longitude}
                          onChangeText={(TextInputValue) =>
                            this.setState({ longitude: TextInputValue })
                          }
                          placeholderTextColor="#6F6E6E"
                          autoCorrect={false}
                        />
                      </View>
                    </View>
                  </View>
                  <View>
                    <TouchableOpacity
                      style={styles.btn_tran}
                      onPress={() =>
                        navigate("MapMarker", {
                          Details: UserDetails,
                          refreshlocation: this.refreshlocation
                        })
                      }
                    >
                      <Text style={styles.btn_tran_txt}>
                        {I18n.t("locationbtn")}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
                <View
                > 
                <TouchableOpacity
                  style={styles.AllBtn}
                  onPress={this.UpdateProfileFunction}
                >
                  <Text style={styles.btn_txt}> {I18n.t("update")} </Text>
                </TouchableOpacity>
                </View>
              </View>
            </ScrollView>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </View>
    );
  }
}
