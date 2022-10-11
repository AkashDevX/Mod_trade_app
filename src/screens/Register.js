import { Alert, BackHandler, Keyboard, KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View} from 'react-native';
import React, { Component } from 'react';
import CheckBox from "@react-native-community/checkbox";
import COLOR from "../styles/Color";
import { APIUrl } from '../api/APIUrl';
import Geolocation from '@react-native-community/geolocation';
import I18n from 'react-native-i18n';
import Icon from 'react-native-vector-icons/Ionicons';
import Loader from './Loader';
import RNPickerSelect from 'react-native-picker-select';
import SectionedMultiSelect from 'react-native-sectioned-multi-select';
import { localstor } from './LocalStore';
import { pickerSelectStyles } from '../styles/SharedStyles';
import styles from '../styles/Styles';

export default class Register extends Component {
    constructor(props) {
        super(props)
        this.state = {
            latitude: null,
            longitude: null,
            isShow: false,
            error: null,
            IdHolder: '',
            isLoading: true,
            PickerHolder: { 'province': [{ id: '', value: 'Select' }], 'distric': [{ id: '', value: 'Select' }], 'product': [{ id: '', value: 'Select' }], 'adtype': [{ id: '', value: 'Select' }] },
            OtherHolder: { 'id_type': [{ val_id: '', val_des: 'Select' }], 'gender': [{ val_id: '', val_des: 'Select' }], 'ai_type': [{ val_id: '', val_des: 'Select' }], 'language': [{ val_id: '', val_des: 'Select' }], 'engagSvc': [{ type_code: '', engd_svc: 'Select' }] },
            DistrictHolder: [],
            VetRangeHolder: [],
            Province: '',
            Gender: '',
            District: '',
            LangHolder: '',
            auth_token: '',
            UserPassword: '',
            ConUserPassword: '',
            Address1: '',
            Address2: '',
            Address3: '',
            Lang: null,
            pwShow: true,
            CpwShow: true,
            iconStyle: "ios-eye-off",
            iconStyle_C: "ios-eye-off",
            checked: false,
            AiTecStatus: false,
            UserEmail: '',
            vetItems: [],
            selectedVetItems: [],
            chk_agree: false,
        }
    }



    componentWillMount() {
        BackHandler.addEventListener('hardwareBackPress', this.onBackPress);
    }

    componentWillUnmount() {
        BackHandler.removeEventListener('hardwareBackPress', this.onBackPress);
    }

    onBackPress = () => {
        this.props.navigation.goBack();
        return true;
    }

    receiveLang() {
        localstor.retrieveItem('SelLang').then((result) => {
            if (result !== null) {
                this.setState({ Lang: result });
            } else {
                this.setState({ Lang: 'en' });
            }
        });
    }
    UserConfirmationFunction = () => {
        Alert.alert(
          I18n.t("disclaimer_title"),
          I18n.t("disclaimer_paragh"),
          [{ text: "Cancel" }],
          { cancelable: false }
        );
      };

    UserRegisterFunction = () => {
        
        if (this.state.chk_agree) {
        const { FName, LName, SName, IdHolder, IdNo, Address1, Address2, Address3,
            District, PostCode, latitude, longitude, MobNo_1, MobNo_2,
            UserEmail, LangHolder, Gender, TypeHolder, UserPassword, ConUserPassword,
            AiType, Ai_reg_no, selectedVetItems, Other_ } = this.state;

        if (UserPassword == ConUserPassword) {
            fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/reguser/create", {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    user_firstname: FName,
                    user_lastname: LName,
                    user_shortname: SName,
                    type_of_id: IdHolder,
                    person_id: IdNo,
                    address_line_1: Address1,
                    address_line_2: Address2,
                    address_line_3: Address3,
                    dist_id: District,
                    postcode: PostCode,
                    lattitude: latitude.toString(),
                    longitude: longitude.toString(),
                    mobile_no_1: MobNo_1,
                    mobile_no_2: MobNo_2,
                    email_address: UserEmail,
                    preferred_lang: LangHolder,
                    gender: Gender,
                    busi_main_line: TypeHolder,
                    password: UserPassword,
                    ai_type: AiType,
                    ai_regno: Ai_reg_no,
                    vet_ranges: selectedVetItems,
                    busi_other: Other_
                })

            }).then((response) => response.json())
                .then((responseJson) => {
                    
                    if (responseJson.success == true) {
                        Alert.alert("", responseJson.message);
                        this.props.navigation.goBack();
                        this.props.navigation.push('MainScreen');
                        Keyboard.dismiss();
                    }
                    else {
                        if (responseJson.errors.user_firstname) {
                            Alert.alert(responseJson.errors.user_firstname.toString());
                        }
                        else if (responseJson.errors.user_shortname) {
                            Alert.alert(responseJson.errors.user_shortname.toString());
                        }
                        else if (responseJson.errors.type_of_id) {
                            Alert.alert(responseJson.errors.type_of_id.toString());
                        }
                        else if (responseJson.errors.person_id) {
                            Alert.alert(responseJson.errors.person_id.toString());
                        }
                        else if (responseJson.errors.address_line_1) {
                            Alert.alert(responseJson.errors.address_line_1.toString());
                        }
                        else if (responseJson.errors.dist_id) {
                            Alert.alert(responseJson.errors.dist_id.toString());
                        }
                        else if (responseJson.errors.gender) {
                            Alert.alert(responseJson.errors.gender.toString());
                        }
                        else if (responseJson.errors.email_address) {
                            Alert.alert(responseJson.errors.email_address.toString());
                        }
                        else if (responseJson.errors.password) {
                            Alert.alert(responseJson.errors.password.toString());
                        }
                        else if (responseJson.errors.mobile_no_1) {
                            Alert.alert(responseJson.errors.mobile_no_1.toString());
                        }
                        else if (responseJson.errors.mobile_no_2) {
                            Alert.alert(responseJson.errors.mobile_no_2.toString());
                        }
                        else if (responseJson.errors.preferred_lang) {
                            Alert.alert(responseJson.errors.preferred_lang.toString());
                        }
                        else if (responseJson.errors.busi_main_line) {
                            Alert.alert(responseJson.errors.busi_main_line.toString());
                        }
                        else if (responseJson.errors.vet_ranges) {
                            Alert.alert(responseJson.errors.vet_ranges.toString());
                        }
                        else {
                            Alert.alert(I18n.t("alrt_req_fied"));
                        }
                        Keyboard.dismiss();
                    }
                }).catch((error) => {
                    console.error(error);
                });
        }
        else {
            Alert.alert(I18n.t("pw_not_match_top"), I18n.t("pw_not_match_btm"))
        }
    } else {
        Alert.alert("", I18n.t("disclaimer_error"));
      }
    }

    ShowAlertWithDelay = () => {
        setTimeout(() => {
            this.getPickerElement();
            this.getOtherPickerElement();
        }, 500);
    }

    getDistrict = (selPro) => {
        this.setState({ Province: selPro });
        let myApiUrl = APIUrl.webserviceUrl + "/" + this.state.Lang + "/district/";
        fetch(myApiUrl + selPro, {
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
        })
            .then((response) => response.json())
            .then((responseJson) => {
                if (responseJson.success == true) {

                    this.setState({ isLoading: false, DistrictHolder: responseJson.data.distric });
                    
                }
                else {
                    this.setState({ DistrictHolder: [] });
                }
            }).catch((error) => {
                console.error(error);
            });
            
            // if(){}
            this.setState({ District: selPro });
            let myApiUrl_e = APIUrl.webserviceUrl + "/" + this.state.Lang + "/get_vs_ranges/";
            fetch(myApiUrl_e + selPro, {
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
            })
                .then((response) => response.json())
                .then((responseJson) => {
                    // if (responseJson.success == true) {
                        console.log("Vet Range Valeus : " + responseJson.data);
                        console.log("longitude : " + responseJson.longitude);
                        this.setState({ isLoading: false, VetRangeHolder: responseJson.data.vs_range, vetItems: responseJson.data });
                        console.log("Vet values : " + Object.keys(this.state.vetItems));
                        console.log("VetRangeHolder >>>>>>>>>>>:" + this.state.VetRangeHolder);
                    // }
                    // else {
                        // this.setState({ VetRangeHolder: [] });
                        // console.log("This Function Rune");
                    // }
                }).catch((error) => {
                    console.error(error);
                });
    }

    // getVetRange = (dist_id) => {
    //     fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/get_vs_ranges/", {
    //         method: 'POST',
    //         headers: {
    //             'Accept': 'application/json',
    //             'Content-Type': 'application/json',
    //         },
    //         body: JSON.stringify({
    //             province: this.state.Province,
    //         })

    //     }).then((response) => response.json())
    //         .then((responseJson) => {
    //         if (responseJson.success == true) {
    //                 console.log("Vet Range Valeus : " + responseJson.data);
    //                 this.setState({ isLoading: false, VetRangeHolder: responseJson.data.vs_range, vetItems: responseJson.data });
    //                 console.log("Vet values : " + Object.keys(this.state.vetItems));
    //                 console.log("VetRangeHolder >>>>>>>>>>>:" + this.state.VetRangeHolder);
    //             }
    //             else {
    //                 this.setState({ VetRangeHolder: null });
    //                 console.log("This Function Rune");
    //             }
    //         }).catch((error) => {
    //             console.error(error);
    //         });
    // }
        // this.setState({ District: dist_id });
        // let myApiUrl = APIUrl.webserviceUrl + "/" + this.state.Lang + "/get_vs_ranges/";
        // fetch(myApiUrl + dist_id, {
        //     headers: {
        //         'Accept': 'application/json',
        //         'Content-Type': 'application/json',
        //     },
        // })
        //     .then((response) => response.json())
        //     .then((responseJson) => {
        //         if (responseJson.success == true) {
        //             console.log("Vet Range Valeus : " + responseJson.data);
        //             this.setState({ isLoading: false, VetRangeHolder: responseJson.data.vs_range, vetItems: responseJson.data });
        //             console.log("Vet values : " + Object.keys(this.state.vetItems));
        //             console.log("VetRangeHolder >>>>>>>>>>>:" + this.state.VetRangeHolder);
        //         }
        //         else {
        //             this.setState({ VetRangeHolder: null });
        //             console.log("This Function Rune");
        //         }
        //     }).catch((error) => {
        //         console.error(error);
        //     });
    // }

    getPickerElement = () => {
        fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/searchdropdown", {
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
        }).then((response) => response.json())
            .then((responseJson) => {
                this.setState({
                    PickerHolder: responseJson.data
                });
            }).catch((error) => {
                console.error(error);
            });
    }

    removeIsShow() {
        this.state.isShow = false;
    }

    showMessge() {
        if (this.state.isShow = true) {
            Alert.alert("Message");
            this.removeIsShow();
        }
    }

    getOtherPickerElement = () => {
        fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/registerdropdown", {
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
        }).then((response) => response.json())
            .then((responseJson) => {
                this.setState({
                    OtherHolder: responseJson.data
                });
            }).catch((error) => {
                console.error(error);
            });
    }

    changePwShow() {
        this.setState(prevState => ({
            iconStyle: prevState.iconStyle === "ios-eye" ? "ios-eye-off" : "ios-eye",
            pwShow: !prevState.pwShow
        }));
    }

    changeCPwShow() {
        this.setState(prevState => ({
            iconStyle_C: prevState.iconStyle_C === "ios-eye" ? "ios-eye-off" : "ios-eye",
            CpwShow: !prevState.CpwShow
        }));
    }

    componentDidMount() {
        this.receiveLang();
        this.ShowAlertWithDelay();
        const NO_LOCATION_PROVIDER_AVAILABLE = 2;
        Geolocation.getCurrentPosition(
            (position) => {
                this.setState({
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                    error: null,
                    isShow: false,
                    isLoading: false
                });
            },
            (error) => {
                if (error.code === NO_LOCATION_PROVIDER_AVAILABLE) {
                    Alert.alert(I18n.t("loc_msg"));
                    console.log(error.message);
                    console.log(error.code);
                    this.props.navigation.goBack();
                }
            },
            { enableHighAccuracy: true, timeout: 50000, maximumAge: 1000 },
        );
    }

    toggleAiTecStatus() {
        this.setState({
            AiTecStatus: !this.state.AiTecStatus
        })
    }

    onSelectedItemsChange = (selectedItems) => {

        if (selectedItems.length > 3) {
            return;
        }
        this.setState({ confirmText: `${selectedItems.length}/${3}` })
        this.setState({ selectedVetItems: selectedItems });
        console.log(this.state.selectedVetItems);
    };

    render() {
        const keyboardVerticalOffset = Platform.OS === 'ios' ? 90 : 0
        
        showAiTech = () => {
            
            if (this.state.TypeHolder == "AI") {
                return (
                    <View>
                            
                     {this.state.error &&

                        <Text>
                             Error message: {this.state.error}
                        </Text>
                     }
   
                        <View>
                            <Text style={styles.textitem}> {I18n.t("ai_type")} * </Text>
                            <View style={styles.picker_Style}>
                                <RNPickerSelect
                                    placeholder={{ label: I18n.t("dropdown_placeholder"), value: null }}
                                    items={this.state.OtherHolder['ai_type'].map((item, key) => ({ label: item.val_des, value: item.val_id, key: key }))}
                                    onValueChange={(value) =>
                                        this.setState({ AiType: value })
                                    }
                                    value={this.state.AiType}
                                    ref={(el) => {
                                        this.aiTypePicker = el;
                                    }}
                                    InputAccessoryView={this.InputAccessoryView}
                                    useNativeAndroidPickerStyle={true}
                                    Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                                    style={{ ...pickerSelectStyles }}
                                />
                            </View>
                        </View>
                        <View>
                            <Text style={styles.textitem}>{I18n.t("ai_reg_no")} *</Text>
                            <TextInput
                                style={styles.txtinput}
                                onChangeText={Ai_reg_no => this.setState({ Ai_reg_no })}
                                value={this.state.Ai_reg_no}
                                placeholder={I18n.t("ai_reg_no")}
                                placeholderTextColor="#6F6E6E"
                                autoCorrect={false}
                                maxLength={10}>
                            </TextInput>
                        </View>
                        
                    </View>
                );
            } else if (this.state.TypeHolder == "OTHER") {
                return (
                    <View>
                        <Text style={styles.textitem}>{I18n.t("other_txt")}</Text>
                        <TextInput
                            style={styles.txtinput}
                            onChangeText={Other_ => this.setState({ Other_ })}
                            placeholder={I18n.t("other_txt")}
                            value={this.state.Other_}
                            placeholderTextColor="#6F6E6E"
                            autoCorrect={false}
                            maxLength={30}>
                        </TextInput>
                    </View>

                );
            } else {
                return (null);
            }
        }

        return (
            <View>
                <Loader isLoading={this.state.isLoading} />
                <SafeAreaView>
                    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : null}
                        keyboardVerticalOffset={keyboardVerticalOffset}>
                        <ScrollView >
                            <View style={styles.mainScreenBox}>
                                <Text style={styles.title}>{I18n.t("r1_heading")}</Text>
                                <View>
                                    <Text style={styles.textitem}>{I18n.t("f_name")} *</Text>
                                    <TextInput
                                        style={styles.txtinput}
                                        onChangeText={FName => this.setState({ FName })}
                                        placeholder={I18n.t("f_name")}
                                        placeholderTextColor="#6F6E6E"
                                        autoCorrect={false}
                                        maxLength={40}>
                                    </TextInput>
                                </View>
                                <View>
                                    <Text style={styles.textitem}>{I18n.t("l_name")} </Text>
                                    <TextInput
                                        style={styles.txtinput}
                                        onChangeText={LName => this.setState({ LName })}
                                        placeholder={I18n.t("l_name")}
                                        placeholderTextColor="#6F6E6E"
                                        autoCorrect={false}
                                        maxLength={40}>
                                    </TextInput>
                                </View>
                                <View>
                                    <Text style={styles.textitem}>{I18n.t("s_name")} *</Text>
                                    <TextInput
                                        style={styles.txtinput}
                                        onChangeText={SName => this.setState({ SName })}
                                        placeholder={I18n.t("s_name")}
                                        placeholderTextColor="#6F6E6E"
                                        autoCorrect={false}
                                        maxLength={8}>
                                    </TextInput>
                                </View>
                                <View>
                                    <Text style={styles.textitem}> {I18n.t("gender")} *</Text>
                                    <View style={styles.picker_Style}>
                                        <RNPickerSelect
                                            placeholder={{ label: I18n.t("dropdown_placeholder"), value: null }}
                                            items={this.state.OtherHolder["gender"].map((item, key) => ({ label: item.val_des, value: item.val_id, key: key }))}
                                            onValueChange={(value) =>
                                                this.setState({ Gender: value })
                                            }
                                            value={this.state.Gender}
                                            ref={(el) => {
                                                this.genderPicker = el;
                                            }}
                                            InputAccessoryView={this.InputAccessoryView}
                                            useNativeAndroidPickerStyle={true}
                                            Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                                            style={{ ...pickerSelectStyles }}
                                        />
                                    </View>
                                </View>
                                <View>
                                    <Text style={styles.textitem}> {I18n.t("id_type")} *</Text>
                                    <View style={styles.picker_Style}>
                                        <RNPickerSelect
                                            placeholder={{ label: I18n.t("dropdown_placeholder"), value: null }}
                                            items={this.state.OtherHolder["id_type"].map((item, key) => ({ label: item.val_des, value: item.val_id, key: key }))}
                                            onValueChange={(value) =>
                                                this.setState({ IdHolder: value })
                                            }
                                            value={this.state.IdHolder}
                                            ref={(el) => {
                                                this.idTypePicker = el;
                                            }}
                                            InputAccessoryView={this.InputAccessoryView}
                                            useNativeAndroidPickerStyle={true}
                                            Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                                            style={{ ...pickerSelectStyles }}
                                        />
                                    </View>
                                </View>
                                <View>
                                    <Text style={styles.textitem}>{I18n.t("id_no")} *</Text>
                                    <TextInput
                                        style={styles.txtinput}
                                        onChangeText={IdNo => this.setState({ IdNo })}
                                        placeholder={I18n.t("id_no")}
                                        placeholderTextColor="#6F6E6E"
                                        autoCorrect={false}
                                        maxLength={15}>
                                    </TextInput>
                                </View>

                                <View>
                                    <Text style={styles.textitem}> {I18n.t("bus_type")} *</Text>
                                    <View style={styles.picker_Style}>
                                        <RNPickerSelect
                                            placeholder={{ label: I18n.t("dropdown_placeholder"), value: null }}
                                            items={this.state.OtherHolder['engagSvc'].map((item, key) => ({ label: item.engd_svc, value: item.type_code, key: key }))}
                                            onValueChange={(value) =>
                                                this.setState({ TypeHolder: value })
                                            }

                                            value={this.state.TypeHolder}
                                            ref={(el) => {
                                                this.typeHolderPicker = el;
                                            }}
                                            InputAccessoryView={this.InputAccessoryView}
                                            useNativeAndroidPickerStyle={true}
                                            Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                                            style={{ ...pickerSelectStyles }}
                                        />
                                    </View>
                                </View>

                                <View>
                                    {this.state.TypeHolder == "AI" ? (<Text style={styles.textitem}>{I18n.t("address_ai")} *</Text>) : null}
                                    {this.state.TypeHolder != "AI" ? (<Text style={styles.textitem}>{I18n.t("address")} *</Text>) : null}

                                    <TextInput
                                        style={[styles.txtinput, { marginBottom: '1%' }]}
                                        onChangeText={Address1 => this.setState({ Address1 })}
                                        placeholder={I18n.t("address1")}
                                        placeholderTextColor="#6F6E6E"
                                        autoCorrect={false}
                                        maxLength={30}>
                                    </TextInput>
                                    <TextInput
                                        style={[styles.txtinput, { marginBottom: '1%' }]}
                                        onChangeText={Address2 => this.setState({ Address2 })}
                                        placeholder={I18n.t("address2")}
                                        placeholderTextColor="#6F6E6E"
                                        autoCorrect={false}
                                        maxLength={30}>
                                    </TextInput>
                                    <TextInput
                                        style={styles.txtinput}
                                        onChangeText={Address3 => this.setState({ Address3 })}
                                        placeholder={I18n.t("address3")}
                                        placeholderTextColor="#6F6E6E"
                                        autoCorrect={false}
                                        maxLength={30}>
                                    </TextInput>
                                </View>
                                <View>
                                    <Text style={styles.textitem}> {I18n.t("province")} *</Text>
                                    <View style={styles.picker_Style}>
                                        <RNPickerSelect
                                            placeholder={{ label: I18n.t("dropdown_placeholder"), value: null }}
                                            items={this.state.PickerHolder["province"].map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                                            onValueChange={(value) =>
                                                this.getDistrict(value)
                                            }
                                            value={this.state.Province}
                                            
                                            
                                            ref={(el) => {
                                                this.provincePicker = el;
                                            }}
                                            InputAccessoryView={this.InputAccessoryView}
                                            useNativeAndroidPickerStyle={true}
                                            Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                                            style={{ ...pickerSelectStyles }}
                                        />
                                    </View>
                                </View>
                                <View>
                                    <Text style={styles.textitem}> {I18n.t("district")} *</Text>
                                    <View style={styles.picker_Style}>
                                        <RNPickerSelect
                                            placeholder={{ label: I18n.t("dropdown_placeholder"), value: null }}
                                            items={this.state.DistrictHolder.map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                                            onValueChange={(value) =>
                                                this.setState({ District: value })
                                               
                                            }
                                            value={this.state.District}
                                            // onValueChange={(value) =>
                                            //     this.getVetRange(this.state.Province)
                                            // }

                                            ref={(el) => {
                                                this.districtPicker = el;
                                            }}
                                            
                                            InputAccessoryView={this.InputAccessoryView}
                                            useNativeAndroidPickerStyle={true}
                                            Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                                            style={{ ...pickerSelectStyles }}
                                        />
                                    </View>
                                </View>
                                {/* {this.state.TypeHolder == "AI" ? (
                                     this.getVetRange(this.state.Province)
                                ) : null}, */}
                                {this.state.TypeHolder == "AI" && this.state.VetRangeHolder != [] ? (
                                    
                                <View>
                                    <Text style={styles.textitem}>{I18n.t("vet_range")} *</Text>
                                    <View style={styles.picker_StyleFroMultiple}>
                                        <SectionedMultiSelect
                                            
                                            items={this.state.VetRangeHolder}
                                            uniqueKey="id"
                                            subKey="vs_range"
                                            selectText="Choose some things..."
                                            onSelectedItemsChange={this.onSelectedItemsChange}
                                            selectedItems={this.state.selectedVetItems}
                                            

                                        />

                                        {/* <RNPickerSelect
                                            placeholder={{ label: I18n.t("dropdown_placeholder"), value: null }}
                                            items={this.state.VetRangeHolder.map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                                            onValueChange={(value) =>
                                                this.setState({ VetRange: vaddlue })
                                            }
                                            value={this.state.VetRange}
                                            ref={(el) => {
                                                this.vetRangePicker = el;
                                            }}
                                            InputAccessoryView={this.InputAccessoryView}
                                            useNativeAndroidPickerStyle={true}
                                            Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                                            style={{ ...pickerSelectStyles }}
                                        /> */}
                                    </View>
                                </View>
                                 ) : null}
                                <View>
                                    <Text style={styles.textitem}>{I18n.t("post_code")}</Text>
                                    <TextInput
                                        style={styles.txtinput}
                                        onChangeText={PostCode => this.setState({ PostCode })}
                                        placeholder={I18n.t("post_code")}
                                        placeholderTextColor="#6F6E6E"
                                        autoCorrect={false}
                                        maxLength={7}>
                                    </TextInput>
                                </View>
                                <View>
                                    <Text style={styles.textitem}>{I18n.t("latitude")} *</Text>
                                    <TextInput
                                        style={styles.txtinput}
                                        onChangeText={latitude => this.setState({ latitude })}
                                        editable={false}
                                        placeholderTextColor="#6F6E6E"
                                        autoCorrect={false}
                                        maxLength={15}>
                                        {this.state.latitude}
                                    </TextInput>
                                </View>
                                <View>
                                    <Text style={styles.textitem}>{I18n.t("longitude")} *</Text>
                                    <TextInput
                                        style={styles.txtinput}
                                        onChangeText={longitude => this.setState({ longitude })}
                                        editable={false}
                                        placeholderTextColor="#6F6E6E"
                                        autoCorrect={false}
                                        maxLength={15}>
                                        {this.state.longitude}
                                    </TextInput>
                                </View>
                                <View>
                                    <Text style={styles.textitem}>{I18n.t("mob_no_1")} * {I18n.t("uer_id_msg")}</Text>
                                    <TextInput
                                        style={styles.txtinput}
                                        keyboardType="numeric"
                                        onChangeText={MobNo_1 => this.setState({ MobNo_1 })}
                                        placeholder={I18n.t("mob_no_1")}
                                        placeholderTextColor="#6F6E6E"
                                        autoCorrect={false}
                                        maxLength={10}>
                                    </TextInput>
                                </View>
                                <View>
                                    <Text style={styles.textitem}>{I18n.t("mob_no_2")}</Text>
                                    <TextInput
                                        style={styles.txtinput}
                                        keyboardType="numeric"
                                        onChangeText={MobNo_2 => this.setState({ MobNo_2 })}
                                        placeholder={I18n.t("mob_no_2")}
                                        placeholderTextColor="#6F6E6E"
                                        autoCorrect={false}
                                        maxLength={10}>
                                    </TextInput>
                                </View>
                                <View>
                                    <Text style={styles.textitem}>{I18n.t("email")}</Text>
                                    <TextInput
                                        style={styles.txtinput}
                                        onChangeText={UserEmail => this.setState({ UserEmail })}
                                        placeholder={I18n.t("email")}
                                        placeholderTextColor="#6F6E6E"
                                        autoCorrect={false}
                                        maxLength={35}>
                                    </TextInput>
                                </View>
                                <View>
                                    <Text style={styles.textitem}>{I18n.t("pw")} *</Text>
                                    <View style={{ flexDirection: 'row' }}>
                                        <TextInput
                                            style={styles.txtinput}
                                            secureTextEntry={this.state.pwShow}
                                            onChangeText={UserPassword => this.setState({ UserPassword })}
                                            placeholder={I18n.t("pw")}
                                            placeholderTextColor="#6F6E6E"
                                            autoCorrect={false}
                                            maxLength={30}>
                                        </TextInput>
                                        <Icon style={styles.icon} name={this.state.iconStyle} onPress={() => this.changePwShow()}></Icon>
                                    </View>
                                </View>
                                <View>
                                    <Text style={styles.textitem}>{I18n.t("c_pw")} *</Text>
                                    <View style={{ flexDirection: 'row' }}>
                                        <TextInput
                                            style={styles.txtinput}
                                            secureTextEntry={this.state.CpwShow}
                                            onChangeText={ConUserPassword => this.setState({ ConUserPassword })}
                                            placeholder={I18n.t("c_pw")}
                                            placeholderTextColor="#6F6E6E"
                                            autoCorrect={false}
                                            maxLength={30}>
                                        </TextInput>
                                        <Icon style={styles.icon} name={this.state.iconStyle_C} onPress={() => this.changeCPwShow()}></Icon>
                                    </View>
                                </View>
                                <View>
                                    <Text style={styles.textitem}> {I18n.t("language")} *</Text>
                                    <View style={styles.picker_Style}>
                                        <RNPickerSelect
                                            placeholder={{ label: I18n.t("dropdown_placeholder"), value: null }}
                                            items={this.state.OtherHolder['language'].map((item, key) => ({ label: item.val_des, value: item.val_id, key: key }))}
                                            onValueChange={(value) =>
                                                this.setState({ LangHolder: value })
                                            }
                                            value={this.state.LangHolder}
                                            ref={(el) => {
                                                this.languagePicker = el;
                                            }}
                                            InputAccessoryView={this.InputAccessoryView}
                                            useNativeAndroidPickerStyle={true}
                                            Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                                            style={{ ...pickerSelectStyles }}
                                        />
                                    </View>
                                </View>
                                {/* <View
                                        style={{
                                            alignItems: "flex-start",
                                            justifyContent: "flex-start",
                                            marginTop: "2%",
                                            flexDirection: "row",
                                        }}
                                        > */}
                                        <View
                                            style={{
                                            width: "100%",
                                            flexDirection: "row",
                                            alignItems: "center",
                                            }}
                                        >
                                            <CheckBox
                                            tintColors={{ true: COLOR.PRIMARY }}
                                            value={this.state.chk_agree}
                                            style={{ width: 20, height: 20, marginRight: 8 }}
                                            boxType={"square"}
                                            onCheckColor={COLOR.PRIMARY}
                                            onTintColor={COLOR.PRIMARY}
                                            onValueChange={() =>
                                                this.setState({ chk_agree: !this.state.chk_agree })
                                            }
                                            />
                                            <Text
                                            style={[styles.texthref]}
                                            onPress={this.UserConfirmationFunction}
                                            >
                                            {" "}
                                            {I18n.t("disclaimer_link")}{" "}
                                            </Text>
                                        {/* </View> */}
                                </View>
                                {/* <View>
                                    <Text style={styles.textitem}> {I18n.t("bus_type")} *</Text>
                                    <View style={styles.picker_Style}>
                                        <RNPickerSelect
                                            placeholder={{ label: I18n.t("dropdown_placeholder"), value: null }}
                                            items={this.state.OtherHolder['engagSvc'].map((item, key) => ({ label: item.engd_svc, value: item.type_code, key: key }))}
                                            onValueChange={(value) =>
                                                this.setState({ TypeHolder: value })
                                            }
                                            value={this.state.TypeHolder}
                                            ref={(el) => {
                                                this.typeHolderPicker = el;
                                            }}
                                            InputAccessoryView={this.InputAccessoryView}
                                            useNativeAndroidPickerStyle={true}
                                            Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                                            style={{ ...pickerSelectStyles }}
                                        />
                                    </View>
                                </View> */}
                                {showAiTech()}
                                <TouchableOpacity style={styles.AllBtn} onPress={this.UserRegisterFunction}>
                                    <Text style={styles.btn_txt}>{I18n.t("submit_btn")}</Text>
                                </TouchableOpacity>
                            </View>
                        </ScrollView>
                    </KeyboardAvoidingView>
                </SafeAreaView>
            </View>
        );
    }
}
