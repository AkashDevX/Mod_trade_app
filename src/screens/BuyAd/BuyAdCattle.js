import React, { Component } from "react";
import { Alert, BackHandler, Keyboard, KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import I18n from "react-native-i18n";
import RNPickerSelect from 'react-native-picker-select';
import Icon from 'react-native-vector-icons/Ionicons';
import { APIUrl } from '../../api/APIUrl';
import { pickerSelectStyles } from '../../styles/SharedStyles';
import styles from "../../styles/Styles";
import Loader from '../Loader';
import { localstor } from '../LocalStore';


class BuyAdCattle extends Component {

  constructor(props) {
    super(props);
    this.state = {
      PickerHolder: { 'ad_duration': [{ id: '', value: 'Select' }], 'gender': [{ id: '', value: 'Select' }], 'parenting_state': [{ id: '', value: 'Select' }], 'breed_type': [{ id: '', value: 'Select' }] },
      Token: null,
      isLogin: false,
      isLoading: true,
      per: false,
      Adid_Ctl_P: null,
      row_no: null,
      seq_no: null,
      Ad_type: 'BUYER',
      DayCtl_P: null,
      Pro_Ser_type: 'CATL',
      uniqueValue: 0,
      Comments: '',
      Lang: null,
      Ad_Title: null
    };
  }

  getPickerElement = () => {

    if (this.state.Token !== null) {

      fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/dpdwn_catl_ad", {
        headers: {
          Authorization: "Bearer" + " " + this.state.Token,
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
      }).then((response) => response.json())
        .then((responseJson) => {
          this.setState({ isLoading: false, PickerHolder: responseJson.data });
        }).catch((error) => {
          console.error(error);
        }, 5000);
    }
    else {
      this.props.navigation.navigate('Login');
    }
  }

  saveAdid_Ctl_P(Adid_Ctl_P) {
    localstor.saveItem("Adid_Ctl_P", Adid_Ctl_P);
  }
  saveRowNoCtl_P(RowNoCtl_P) {
    localstor.saveItem("RowNoCtl_P", RowNoCtl_P);
  }
  saveSeqNoCtl_P(SeqNoCtl_P) {
    localstor.saveItem("SeqNoCtl_P", SeqNoCtl_P);
  }
  saveDayCtl_P(DayCtl_P) {
    localstor.saveItem("DayCtl_P", DayCtl_P);
  }
  saveLang(Sellang) {
    localstor.saveItem('SelLang', Sellang);
  }
  saveTitleCtl(TitleCtl) {
    localstor.saveItem("TitleCtl", TitleCtl);
  }

  receiveTitleCtl() {
    localstor.retrieveItem("TitleCtl").then(result => {
      if (result !== null) {
        this.setState({ Ad_Title: result });
      } else {
        this.setState({ Ad_Title: '' });
      }
    });
  }

  receiveDayCtl_P() {
    localstor.retrieveItem("DayCtl_P").then(result => {
      if (result !== null) {
        this.setState({ DayCtl_P: result });
      } else {
      }
    });
  }
  receiveAdid_Ctl_P() {
    localstor.retrieveItem("Adid_Ctl_P").then(result => {
      if (result !== null) {
        this.setState({ Adid_Ctl_P: result });
      } else {
        this.setState({ Adid_Ctl_P: null });
      }
    });
  }
  receiveRowNoCtl_P() {
    localstor.retrieveItem("RowNoCtl_P").then(result => {
      if (result !== null) {
        this.setState({ row_no: result });
      } else {
      }
    });
  }
  receiveSeqNoCtl_P() {
    localstor.retrieveItem("SeqNoCtl_P").then(result => {
      if (result !== null) {
        this.setState({ seq_no: result });
      } else {
      }
    });
  }
  receiveLang() {
    localstor.retrieveItem('SelLang').then((result) => {
      if (result !== null) {
        this.setState({ Lang: result });
        I18n.locale = result;
        this.saveLang(result);
      } else {
        this.setState({ Lang: 'en' });
      }
    });
  }

  removeDayCtl_P(e) {
    e.preventDefault();
    localstor.removeItem('DayCtl_P');
  }
  removeAdid_Ctl_P(e) {
    e.preventDefault();
    localstor.removeItem('Adid_Ctl_P');
  }
  removeTitleCtl(e) {
    e.preventDefault();
    localstor.removeItem('TitleCtl');
  }

  removeRowNoCtl_P(e) {
    e.preventDefault();
    localstor.removeItem('RowNoCtl_P');
  }
  removeSeqNoCtl_P(e) {
    e.preventDefault();
    localstor.removeItem('SeqNoCtl_P');
  }

  SubmitFunctionNextForUpdate = () => {

    const { row_no } = this.state;
    const { seq_no } = this.state;
    const { Ad_type } = this.state;

    fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/next_cat_load", {
      method: "POST",
      headers: {
        Authorization: "Bearer" + " " + this.state.Token,
        Accept: "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        ctlpur_rowno: row_no,
        seq_no: seq_no,
        advert_type: Ad_type
      })
    })
      .then(response => response.json())
      .then(responseJson => {
        if (responseJson.success == true) {
          this.setState({
            PreHolder: responseJson.data,
            Breed_type: responseJson.data.breed_type,
            no_of_Ctl_P: responseJson.data.no_of_cattle.toString(),
            Gender: responseJson.data.gender,
            Comments: responseJson.data.comments

          });
          this.saveSeqNoCtl_P(responseJson.data.seq_no);
          this.receiveSeqNoCtl_P();
          Keyboard.dismiss();
        } else {
          this.saveSeqNoCtl_P(seq_no + 1);
          this.receiveSeqNoCtl_P();
          this.props.navigation.goBack();
          this.props.navigation.push("BuyAdCattle");
        }
      })
      .catch(error => {
        console.error(error);
      });
  };

  SubmitFunctionUpdate = () => {

    const { Ad_type } = this.state;
    const { Adid_Ctl_P } = this.state;
    const { row_no } = this.state;
    const { seq_no } = this.state;
    const { Breed_type } = this.state;
    const { no_of_Ctl_P } = this.state;
    const { Gender } = this.state;
    const { Comments } = this.state;
    const { Ad_Title } = this.state;

    fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/update_catlbreed", {
      method: "PUT",
      headers: {
        Authorization: "Bearer" + " " + this.state.Token,
        Accept: "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({

        advert_type: Ad_type,
        advert_id: Adid_Ctl_P,
        cattle_row: row_no,
        title: Ad_Title,
        breed_details: {
          seq_no: seq_no,
          breed_type: Breed_type,
          no_of_catles: no_of_Ctl_P,
          gender: Gender,
          comment: Comments
        }
      })
    })
      .then(response => response.json())
      .then(responseJson => {
        if (
          responseJson.success == true
        ) {
          Alert.alert(responseJson.message);
          this.SubmitFunctionNextForUpdate();
          Keyboard.dismiss();
        } else {
          Alert.alert(responseJson.message);
        }
      })
      .catch(error => {
        console.error(error);
      });
  };

  SubmitFunctionYes = () => {

    const { Ad_type } = this.state;
    const { DayCtl_P } = this.state;
    const { Pro_Ser_type } = this.state;
    const { Adid_Ctl_P } = this.state;
    const { Breed_type } = this.state;
    const { no_of_Ctl_P } = this.state;
    const { Gender } = this.state;
    const { Comments } = this.state;
    const { Ad_Title } = this.state;

    console.log("Ad_type :" + Ad_type)

    fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/catle_adsave", {
      method: "POST",
      headers: {
        Authorization: "Bearer" + " " + this.state.Token,
        Accept: "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        advert_type: Ad_type,
        advert_duration: DayCtl_P,
        prodsvc_id: Pro_Ser_type,
        advert_id: Adid_Ctl_P,
        title: Ad_Title,
        breed_details: {
          breed_type: Breed_type,
          no_of_catles: no_of_Ctl_P,
          gender: Gender,
          comment: Comments
        }
      })
    })
      .then(response => response.json())
      .then(responseJson => {
        if (
          responseJson.success == true
        ) {
          this.setState({
          });
          this.saveDayCtl_P(this.state.DayCtl_P);
          this.saveTitleCtl(this.state.Ad_Title);
          this.saveAdid_Ctl_P(responseJson.data.advert_id.advert_id);
          this.saveRowNoCtl_P(responseJson.data.cattle_row);
          this.saveSeqNoCtl_P(responseJson.data.craetd_breed_seq + 1);
          Alert.alert(responseJson.message);
          this.props.navigation.goBack();
          this.props.navigation.push("BuyAdCattle");
          Keyboard.dismiss();
        } else {
          if (responseJson.errors.advert_type) {
            Alert.alert(responseJson.errors.advert_type.toString());

          } else if (responseJson.errors.title) {
            Alert.alert(responseJson.errors.title.toString());

          } else if (responseJson.errors.advert_duration) {
            Alert.alert(responseJson.errors.advert_duration.toString());

          } else if (responseJson.errors.prodsvc_id) {
            Alert.alert(responseJson.errors.prodsvc_id.toString());
          }
          else if (responseJson.errors.breed_details.breed_type) {
            Alert.alert(responseJson.errors.breed_details.breed_type.toString());
          }
          else if (responseJson.errors.breed_details.no_of_catles) {
            Alert.alert(responseJson.errors.breed_details.no_of_catles.toString());
          }
          else if (responseJson.errors.breed_details.gender) {
            Alert.alert(responseJson.errors.breed_details.gender.toString());
          }
          else {
            Alert.alert(I18n.t("alrt_req_fied"));
          }
        }
      })
      .catch(error => {
        console.error(error);
      });
  };

  SubmitFunctionPre = () => {

    const { row_no } = this.state;
    const { seq_no } = this.state;
    const { Ad_type } = this.state;

    fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/pre_cat_load", {
      method: "POST",
      headers: {
        Authorization: "Bearer" + " " + this.state.Token,
        Accept: "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        ctlpur_rowno: row_no,
        seq_no: seq_no,
        advert_type: Ad_type
      })
    })
      .then(response => response.json())
      .then(responseJson => {
        if (responseJson.success == true) {
          this.setState({
            PreHolder: responseJson.data,
            Breed_type: responseJson.data.breed_type,
            no_of_Ctl_P: responseJson.data.no_of_cattle.toString(),
            Gender: responseJson.data.gender,
            Comments: responseJson.data.comments
          });

          Alert.alert(responseJson.message);
          this.saveSeqNoCtl_P(responseJson.data.seq_no);
          this.receiveSeqNoCtl_P();
          Keyboard.dismiss();
        } else {
          Alert.alert(responseJson.message);
        }
      })
      .catch(error => {
        console.error(error);
      });
  };

  SubmitFunctionNxt = () => {

    const { row_no } = this.state;
    const { seq_no } = this.state;
    const { Ad_type } = this.state;

    fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/next_cat_load", {
      method: "POST",
      headers: {
        Authorization: "Bearer" + " " + this.state.Token,
        Accept: "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        ctlpur_rowno: row_no,
        seq_no: seq_no,
        advert_type: Ad_type
      })
    })
      .then(response => response.json())
      .then(responseJson => {
        if (responseJson.success == true) {
          this.setState({
            PreHolder: responseJson.data,
            Breed_type: responseJson.data.breed_type,
            no_of_Ctl_P: responseJson.data.no_of_cattle.toString(),
            Gender: responseJson.data.gender,
            Comments: responseJson.data.comments

          });
          this.saveSeqNoCtl_P(responseJson.data.seq_no);
          this.receiveSeqNoCtl_P();
          Alert.alert(responseJson.message);
          Keyboard.dismiss();
        } else {
          this.saveSeqNoCtl_P(seq_no + 1);
          this.receiveSeqNoCtl_P();
          this.props.navigation.goBack();
          this.props.navigation.push("BuyAdCattle");
          Alert.alert(responseJson.message);
        }
      })
      .catch(error => {
        console.error(error);
      });
  };

  SubmitFunctionCreateNew = () => {
    this.props.navigation.goBack();
    this.props.navigation.push('BuyAdCattle');
  }

  SubmitFunctionNo = (e) => {

    const { Ad_type } = this.state;
    const { DayCtl_P } = this.state;
    const { Pro_Ser_type } = this.state;
    const { Breed_type } = this.state;
    const { Adid_Ctl_P } = this.state;
    const { no_of_Ctl_P } = this.state;
    const { Gender } = this.state;
    const { Comments } = this.state;
    const { Ad_Title } = this.state;

    fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/catle_adsave", {
      method: "POST",
      headers: {
        Authorization: "Bearer" + " " + this.state.Token,
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        advert_type: Ad_type,
        advert_duration: DayCtl_P,
        prodsvc_id: Pro_Ser_type,
        advert_id: Adid_Ctl_P,
        title: Ad_Title,
        breed_details:
        {
          breed_type: Breed_type,
          no_of_catles: no_of_Ctl_P,
          gender: Gender,
          comment: Comments
        }
      })
    })
      .then(response => response.json())
      .then(responseJson => {
        console.log("responseJson :" + responseJson.message)
        if (
          responseJson.success == true
        ) {
          this.setState({
            per: true
          });

          this.removeAdid_Ctl_P(e);
          this.removeTitleCtl(e);
          this.removeSeqNoCtl_P(e);
          this.removeRowNoCtl_P(e);
          this.removeDayCtl_P(e);

          Alert.alert(responseJson.message);
          this.props.navigation.goBack();
          this.props.navigation.push("MainScreen");
          Keyboard.dismiss();
        } else {
          console.log(responseJson.errors);

          if (responseJson.errors.advert_type) {
            Alert.alert(
              responseJson.errors.advert_type.toString()
            );
          } else if (responseJson.errors.title) {
            Alert.alert(
              responseJson.errors.title.toString()
            );
          } else if (responseJson.errors.advert_duration) {
            Alert.alert(
              responseJson.errors.advert_duration.toString()
            );
          } else if (responseJson.errors.prodsvc_id) {
            Alert.alert(
              responseJson.errors.prodsvc_id.toString()
            );
          }
          else if (responseJson.errors.breed_details.breed_type) {
            Alert.alert(
              responseJson.errors.breed_details.breed_type.toString()
            );
          }
          else if (responseJson.errors.breed_details.no_of_catles) {
            Alert.alert(
              responseJson.errors.breed_details.no_of_catles.toString()
            );
          }
          else if (responseJson.errors.breed_details.gender) {
            Alert.alert(
              responseJson.errors.breed_details.gender.toString()
            );
          }
          else {
            Alert.alert(I18n.t("alrt_req_fied"));
          }
        }
      })
      .catch(error => {
        console.error(error);
      });
  };

  SubmitFunctionDelete = () => {

    const { row_no } = this.state;
    const { seq_no } = this.state;
    const { Ad_type } = this.state;

    fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/delete_catlbreed", {
      method: "DELETE",
      headers: {
        Authorization: "Bearer" + " " + this.state.Token,
        Accept: "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        ctlpur_rowno: row_no,
        seq_no: seq_no,
        advert_type: Ad_type
      })
    })
      .then(response => response.json())
      .then(responseJson => {
        if (responseJson.success == true) {
          this.saveSeqNoCtl_P(seq_no);
          this.receiveSeqNoCtl_P();
          Alert.alert(responseJson.message);
          this.SubmitFunctionNextForUpdate();
          Keyboard.dismiss();
        } else {
          Alert.alert(responseJson.message);
        }
      })
      .catch(error => {
        console.error(error);
      });

  };

  ShowAlertWithDelay = () => {
    setTimeout(() => {
      this.getPickerElement();
      this.setState({ isLoading: false });
    }, 3000);
  };

  componentDidMount() {
    const { navigation } = this.props;
    this.focusListener = navigation.addListener("didFocus", () => {
      this.setState(({ uniqueValue }) => ({
        uniqueValue: uniqueValue + 1
      }));
      this.setState({
        isLoading: true,
        DayCtl_P: "",
        Breed_type: "",
        no_of_Ctl_P: "",
        Gender: "",
        Comments: "",
        Ad_Title: null
      });
      this.ShowAlertWithDelay();
      this.receiveLang();
      this.receiveToken();
      this.receiveAdid_Ctl_P();
      this.receiveSeqNoCtl_P();
      this.receiveRowNoCtl_P();
      this.receiveDayCtl_P();
      this.receiveTitleCtl();
    });
  }

  componentWillMount() {
    BackHandler.addEventListener("hardwareBackPress", this.onBackPress);
  }

  componentWillUnmount() {
    this.focusListener.remove();
    BackHandler.removeEventListener("hardwareBackPress", this.onBackPress);
  }

  receiveToken() {
    localstor.retrieveItem("userNewToken").then(result => {
      if (result !== null) {
        this.setState({ isLogin: true, Token: result });
      } else {
        this.setState({ Token: null, isLogin: false });
      }
    });
  }

  onBackPress = () => {
    this.props.navigation.push("MainScreen");
    return true;
  };

  focusNextField = nextField => {
    this.refs[nextField].focus();
  };

  render() {
    const keyboardVerticalOffset = Platform.OS === 'ios' ? 90 : 0
    return (
      <SafeAreaView>
        <Loader isLoading={this.state.isLoading} />
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : null}
          keyboardVerticalOffset={keyboardVerticalOffset}>
          <ScrollView keyboardShouldPersistTaps={'handled'}>
            <View style={styles.mainScreenBox}>
              <Text style={styles.title}>{I18n.t("b_cattle")}</Text>
              {this.state.Adid_Ctl_P !== null ?
                <View>
                  <Text style={styles.textitem}>{I18n.t("title")} : {this.state.Ad_Title}</Text>
                  <Text style={styles.textitem}>{I18n.t("day")} : {this.state.DayCtl_P} {I18n.t("month")}</Text>
                </View> : null}

              {this.state.Adid_Ctl_P == null ?

                <View>
                  <Text style={styles.textitem}>{I18n.t("day")} *</Text>
                  <View style={styles.picker_Style}>
                    <RNPickerSelect
                      placeholder={{ label: I18n.t("dropdown_placeholder"), value: "" }}
                      items={this.state.PickerHolder["ad_duration"].map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                      onValueChange={(value) =>
                        this.setState({ DayCtl_P: value })
                      }
                      value={this.state.DayCtl_P}
                      ref={(el) => {
                        this.durationPicker = el;
                      }}
                      InputAccessoryView={this.InputAccessoryView}
                      useNativeAndroidPickerStyle={true}
                      Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                      style={{ ...pickerSelectStyles }}
                    />
                  </View>
                </View> : null}

              {this.state.Adid_Ctl_P == null ?
                <View>
                  <Text style={styles.textitem}>{I18n.t("title")} *</Text>
                  <TextInput
                    placeholder={I18n.t("title")}
                    onChangeText={Ad_Title => this.setState({ Ad_Title })}
                    placeholderTextColor="#6F6E6E"
                    style={styles.txtinput}
                    value={this.state.Ad_Title}
                  ></TextInput>
                </View> : null}


              <View>
                <Text style={styles.textitem}>{I18n.t("breed_type")} *</Text>
                <View style={styles.picker_Style}>
                  <RNPickerSelect
                    placeholder={{ label: I18n.t("dropdown_placeholder"), value: "" }}
                    items={this.state.PickerHolder["breed_type"].map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                    onValueChange={(value) =>
                      this.setState({ Breed_type: value })
                    }
                    value={this.state.Breed_type}
                    ref={(el) => {
                      this.brredTypePicker = el;
                    }}
                    InputAccessoryView={this.InputAccessoryView}
                    useNativeAndroidPickerStyle={true}
                    Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                    style={{ ...pickerSelectStyles }}
                  />
                </View>
              </View>

              <View>
                <Text style={styles.textitem}>{I18n.t("no_of_cattle")} *</Text>
                <TextInput
                  ref={'no_of_cattle'}
                  returnKeyType='next'
                  placeholder={I18n.t("no_of_cattle")}
                  keyboardType="numeric"
                  onChangeText={no_of_Ctl_P => this.setState({ no_of_Ctl_P })}
                  placeholderTextColor="#6F6E6E"
                  maxLength={10}
                  style={styles.txtinput}
                  value={this.state.no_of_Ctl_P}
                ></TextInput>
              </View>

              <View>
                <Text style={styles.textitem}>{I18n.t("gender")} *</Text>
                <View style={styles.picker_Style}>
                  <RNPickerSelect
                    placeholder={{ label: I18n.t("dropdown_placeholder"), value: "" }}
                    items={this.state.PickerHolder["gender"].map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                    onValueChange={(value) =>
                      this.setState({ Gender: value })
                    }
                    value={this.state.Gender}
                    ref={(el) => {
                      this.genderypePicker = el;
                    }}
                    InputAccessoryView={this.InputAccessoryView}
                    useNativeAndroidPickerStyle={true}
                    Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                    style={{ ...pickerSelectStyles }}
                  />
                </View>
              </View>

              <View>
                <Text style={styles.textitem}>{I18n.t("comments")} </Text>
                <TextInput
                  multiline={true}
                  placeholder={I18n.t("comments")}
                  blurOnSubmit={false}
                  onChangeText={Comments => this.setState({ Comments })}
                  placeholderTextColor="#6F6E6E"
                  style={[styles.txtinput, { height: 100 }]}
                  value={this.state.Comments}
                ></TextInput>
              </View>

              <View style={styles.ClickYes}>
                <Text style={styles.textitem}>{I18n.t("ad_breed_text")} </Text>
                <TouchableOpacity onPress={this.SubmitFunctionYes}><Text style={[styles.textitem, { marginLeft: -18, color: 'orange' }]} >{I18n.t("yes")}</Text></TouchableOpacity>
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', }}>
                <View style={{ justifyContent: 'flex-start', }}>
                  {this.state.seq_no !== null ? <TouchableOpacity style={styles.btn_tran} onPress={this.SubmitFunctionPre}><Text style={[styles.textitem, { color: 'orange' }]} >{I18n.t("previous_btn")}</Text></TouchableOpacity> : null}
                </View>
                <View style={{ justifyContent: 'flex-start', }}>
                  {this.state.seq_no !== null ? <TouchableOpacity style={styles.btn_tran} onPress={this.SubmitFunctionNxt}><Text style={[styles.textitem, { color: 'orange' }]} >{I18n.t("next_btn")}</Text></TouchableOpacity> : null}
                </View>
              </View>
              <TouchableOpacity
                style={styles.AllBtn}
                onPress={e => { this.SubmitFunctionNo(e) }}
              >
                <Text style={styles.btn_txt}>{I18n.t("submit_btn")}</Text>
              </TouchableOpacity>
              {this.state.seq_no !== null ? <TouchableOpacity
                style={[styles.AllBtn, { marginTop: 5 }]}
                onPress={this.SubmitFunctionUpdate}
              >
                <Text style={styles.btn_txt}>{I18n.t("update")}</Text>
              </TouchableOpacity> : null}
              {this.state.seq_no !== null ? <TouchableOpacity
                style={[styles.AllBtn, { marginTop: 5 }]}
                onPress={this.SubmitFunctionDelete}
              >
                <Text style={styles.btn_txt}>{I18n.t("delete")}</Text>
              </TouchableOpacity> : null}
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );

  }
}
export default BuyAdCattle;