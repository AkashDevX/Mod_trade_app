import React, { Component } from "react";
import { Alert, BackHandler, Image, Keyboard, SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import DatePicker from "react-native-datepicker";
// import all basic components
import I18n from "react-native-i18n";
import ImagePicker from 'react-native-image-picker';
import RNPickerSelect from 'react-native-picker-select';
import Icon from 'react-native-vector-icons/Ionicons';
import { APIUrl } from '../api/APIUrl';
import COLOR from "../styles/Color";
import { pickerSelectStyles } from '../styles/SharedStyles';
import styles from "../styles/Styles";
import Loader from './Loader';
import { localstor } from './LocalStore';


var Base64 = { _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", encode: function (e) { var t = ""; var n, r, i, s, o, u, a; var f = 0; e = Base64._utf8_encode(e); while (f < e.length) { n = e.charCodeAt(f++); r = e.charCodeAt(f++); i = e.charCodeAt(f++); s = n >> 2; o = (n & 3) << 4 | r >> 4; u = (r & 15) << 2 | i >> 6; a = i & 63; if (isNaN(r)) { u = a = 64 } else if (isNaN(i)) { a = 64 } t = t + this._keyStr.charAt(s) + this._keyStr.charAt(o) + this._keyStr.charAt(u) + this._keyStr.charAt(a) } return t }, decode: function (e) { var t = ""; var n, r, i; var s, o, u, a; var f = 0; e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); while (f < e.length) { s = this._keyStr.indexOf(e.charAt(f++)); o = this._keyStr.indexOf(e.charAt(f++)); u = this._keyStr.indexOf(e.charAt(f++)); a = this._keyStr.indexOf(e.charAt(f++)); n = s << 2 | o >> 4; r = (o & 15) << 4 | u >> 2; i = (u & 3) << 6 | a; t = t + String.fromCharCode(n); if (u != 64) { t = t + String.fromCharCode(r) } if (a != 64) { t = t + String.fromCharCode(i) } } t = Base64._utf8_decode(t); return t }, _utf8_encode: function (e) { e = e.replace(/\r\n/g, "\n"); var t = ""; for (var n = 0; n < e.length; n++) { var r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r) } else if (r > 127 && r < 2048) { t += String.fromCharCode(r >> 6 | 192); t += String.fromCharCode(r & 63 | 128) } else { t += String.fromCharCode(r >> 12 | 224); t += String.fromCharCode(r >> 6 & 63 | 128); t += String.fromCharCode(r & 63 | 128) } } return t }, _utf8_decode: function (e) { var t = ""; var n = 0; var r = c1 = c2 = 0; while (n < e.length) { r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r); n++ } else if (r > 191 && r < 224) { c2 = e.charCodeAt(n + 1); t += String.fromCharCode((r & 31) << 6 | c2 & 63); n += 2 } else { c2 = e.charCodeAt(n + 1); c3 = e.charCodeAt(n + 2); t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63); n += 3 } } return t } }


class PD_Check extends Component {
    constructor(props) {
        super(props);
        this.state = {
            PickerHolder: {},
            PickerHolder_PdInfo: { 'pd_status_data': [{ val_id: '', val_des: 'Select' }], 'pd_confirmed_by': [{ val_id: '', val_des: 'Select' }] },
            Token: null,
            isLogin: false,
            isLoading: true,
            CowName: null,
            uniqueValue: 0,
            Lang: null,
            ai_reg_no: '',
            BookID: '',
            act_book_no: '',
            refreshing: false,
            Img_type: 'image/png',
            uri_img: '',
            file_name: '',
            editable_: false,
            farmer: '',
            ImageSource: null,
            data_source: null,
            enc_data: null,
            comments: '',
            vetcode: '',
            vet_name: ''
        };
    }

    _onRefresh = () => {
        this.setState({ refreshing: true, isLoading: true });
        // fetchData().then(() => {

        //     this.setState({ refreshing: false });
        // });
        this.getPickerElement();
    }

    getPickerElement = () => {

        let myApiUrl = APIUrl.webserviceUrl + "/" + this.state.Lang + "/get_my_boooking/";

        if (this.state.Token !== null) {

            fetch(myApiUrl + this.state.BookID, {
                method: "POST",
                headers: {
                    Authorization: "Bearer" + " " + this.state.Token,
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
            }).then((response) => response.json())
                .then((responseJson) => {
                    this.setState({
                        // isLoading: false, 
                        PickerHolder: responseJson.data[0],
                        refreshing: false,
                        act_book_no: responseJson.data[0].booking_no,
                        ai_ti_da: responseJson.data[0].time_of_ai,
                        ai_tec: responseJson.data[0].ai_user_name,
                        farmer: responseJson.data[0].farmer_name,
                        CowName: responseJson.data[0].cattle_name
                    });
                    this.getCowDet(responseJson.data[0].cattle_id)
                }).catch((error) => {
                    //Alert.alert("Alert", " please connect to internet");
                    console.error(error);
                }, 5000);
        }
        else {
            this.props.navigation.navigate('Login');
        }
    }

    receiveLang() {
        localstor.retrieveItem('SelLang').then((result) => {
            if (result !== null) {
                this.setState({ Lang: result });
                I18n.locale = result;
                this.saveLang(result);
                //alert(" UserId: " + this.state.UserId);
            } else {
                this.setState({ Lang: 'en' });
                //alert("Not saved");
            }
        });
    }

    saveLang(Sellang) {
        localstor.saveItem('SelLang', Sellang);
    }

    receiveBook_ID() {

        localstor.retrieveItem('Book_ID').then((result) => {

            if (result !== null) {
                this.setState({ BookID: result });
                //console.log(this.state.Token+"test");
            } else {
                //alert("Not saved");
            }
        });
    }

    componentDidMount() {

        const { navigation } = this.props;
        this.focusListener = navigation.addListener("didFocus", () => {
            this.setState(({ uniqueValue }) => ({
                uniqueValue: uniqueValue + 1
            }));
            this.setState({ isLoading: true });
            this.ShowAlertWithDelay();
            this.receiveLang();
            this.receiveBook_ID();
            this.receiveToken();

        });
    }

    componentWillMount() {
        BackHandler.addEventListener('hardwareBackPress', this.onBackPress);
    }

    componentWillUnmount() {
        this.focusListener.remove();
        BackHandler.removeEventListener('hardwareBackPress', this.onBackPress);
    }

    onBackPress = () => {

        // this.props.navigation.push('MainScreen');
        this.props.navigation.goBack();
        return true;
    }

    receiveToken() {

        localstor.retrieveItem('userToken').then((result) => {

            if (result !== null) {
                this.setState({ isLogin: true, Token: result });
            } else {
                this.setState({ Token: null });
            }
        });
    }

    focusNextField = nextField => {
        this.refs[nextField].focus();
    };

    ShowAlertWithDelay = () => {
        setTimeout(() => {
            this.getPickerElement();
        }, 2000);
    };

    getCowDet = (selCowId) => {


        this.setState({ CowId: selCowId, isLoading: true, pd_detec: '', status_prglac: '' });
        let myApiUrl = APIUrl.webserviceUrl + "/" + this.state.Lang + "/pd_check_cattle_data/";

        fetch(myApiUrl + selCowId, {
            headers: {
                Authorization: "Bearer" + " " + this.state.Token,
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
        })
            .then((response) => response.json())
            .then((responseJson) => {


                if (responseJson.success == true) {
                    this.setState({
                        isLoading: false,
                        ai_ti_da: responseJson.data.time_of_ai,
                        ai_tec: responseJson.data.aitech_name,
                        farmer: responseJson.data.farmer_name,
                        ai_reg_no: responseJson.data.ai_regno,
                        PickerHolder_PdInfo: responseJson.data,

                    });
                }
                else {
                    this.setState({
                        isLoading: false,

                    });

                }
            }).catch((error) => {
                console.error(error);
            });

    }

    selectPhotoTapped() {
        const options = {
            quality: 1.0,
            maxWidth: 500,
            maxHeight: 500,
            storageOptions: {
                skipBackup: true
            }
        };

        ImagePicker.showImagePicker(options, (response) => {
            console.log('Response = ', response);

            if (response.didCancel) {
                console.log('User cancelled photo picker');
            }
            else if (response.error) {
                console.log('ImagePicker Error: ', response.error);
            }
            else if (response.customButton) {
                console.log('User tapped custom button: ', response.customButton);
            }
            else {
                let source = { uri: response.uri };

                this.setState({

                    ImageSource: source,
                    data_source: response.data,
                    uri_img: response.uri,
                    file_name: response.fileName,
                    Img_type: response.type,
                    enc_data: Base64.encode(response.data)
                });

            }
        });
    }

    SubmitFunction = () => {

        const { pd_date } = this.state;
        const { pd_detec } = this.state;
        const { status_prglac } = this.state;
        const { vet_name } = this.state;
        const { uri_img } = this.state;
        const { Img_type } = this.state;
        const { file_name } = this.state;
        const { comments } = this.state;
        const { vetcode } = this.state;

        const form = new FormData();

        form.append('pd_date', pd_date)
        form.append('pd_status', status_prglac)
        form.append('vet_name', vet_name)
        form.append('vet_note', comments)
        form.append('tentative_delday', null)
        form.append('vet_code', vetcode)
        if (uri_img !== '') {
            form.append('upload_document', {
                uri: uri_img,
                type: Img_type,
                name: file_name,
            })
        }


        this.setState({ isLoading: true });

        let myApiUrl_1 = APIUrl.webserviceUrl + "/" + this.state.Lang + "/save_pd_check/";

        if (this.state.act_book_no !== '') {

            fetch(myApiUrl_1 + this.state.act_book_no, {
                method: "POST",
                headers: {
                    Authorization: "Bearer" + " " + this.state.Token,
                    Accept: "application/json",
                    "Content-Type": "multipart/form-data",
                },
                body: form,

            })
                .then(response => response.json())
                .then(responseJson => {
                    if (
                        responseJson.success == true
                    ) {
                        this.setState({
                            isLoading: false
                        });

                        Alert.alert(responseJson.message);
                        this.props.navigation.goBack();
                        // this.props.navigation.push('Search_AI');
                        this.props.navigation.push("MainScreen");
                        Keyboard.dismiss();
                    } else if (responseJson.message = "The given data was invalid.") {
                        this.setState({
                            isLoading: false
                        });
                        if (responseJson.errors.pd_date) {
                            Alert.alert(
                                responseJson.errors.pd_date.toString()
                            );
                        }
                        else if (responseJson.errors.vet_code) {
                            Alert.alert(
                                responseJson.errors.vet_code.toString()
                            );
                        }
                        else if (responseJson.errors.pd_status) {
                            Alert.alert(
                                responseJson.errors.pd_status.toString()
                            );
                        }
                        else if (responseJson.errors.vet_name) {
                            Alert.alert(
                                responseJson.errors.vet_name.toString()
                            );
                        }
                        else if (responseJson.errors.vet_note) {
                            Alert.alert(
                                responseJson.errors.vet_note.toString()
                            );
                        }
                        else if (responseJson.errors.upload_document) {
                            Alert.alert(
                                responseJson.errors.upload_document.toString()
                            );
                        }

                    }
                })
                .catch(error => {
                    console.error(error);
                });
        }
        else {
            this.setState({
                isLoading: false
            });
            Alert.alert(I18n.t("name_cow_msg"));
        }
    };

    pdConfBy = (now) => {
        this.setState({ pd_detec: now });
        if (now == 'AIT') {
            this.setState({ vet_now: this.state.ai_tec, editable_: false });
        }
        else if (now == 'ME') {
            this.setState({ vet_now: this.state.farmer, editable_: false });
        }
        else if (now == 'VET') {
            this.setState({ vet_now: '', editable_: true });
        }
    }

    render() {

        return (
            <SafeAreaView>
                <Loader isLoading={this.state.isLoading} />
                <ScrollView
                    keyboardShouldPersistTaps={'handled'}
                // refreshControl={
                //     <RefreshControl
                //         // title="Pull to refresh"
                //         // tintColor="#fff"
                //         // titleColor="#fff"
                //         colors={["#ff9900","#f7cc3e", "#f1a100"]}
                //         progressBackgroundColor='white'
                //         refreshing={this.state.refreshing}
                //         onRefresh={this._onRefresh}
                //     />
                // }
                >
                    <View style={styles.mainScreenBox}>
                        <Text style={styles.title}>{I18n.t("pd_tit")}</Text>

                        <View style={{ flexDirection: 'row' }}>
                            <Text style={[styles.textitem, { width: '50%' }]}>{I18n.t("name_cow")} *</Text>
                            <Text style={[styles.textitem, { width: '50%' }]}>{I18n.t("act_book_no")}</Text>
                        </View>
                        <View style={{ flexDirection: 'row' }}>

                            {/* <View style={[styles.picker_Style, { width: '50%', marginRight: 5 }]}>
                                <Picker
                                    mode="dropdown"
                                    selectedValue={this.state.CowId}
                                    onValueChange={(itemValue, itemIndex) => this.getCowDet(itemValue)}
                                >
                                    <Picker.Item
                                        label={I18n.t("dropdown_placeholder")}
                                        value=""
                                    />
                                    {this.state.PickerHolder['data'].map((item, key) => (

                                        <Picker.Item label={item.cattle_name} value={item.catle_id} key={key} />)
                                    )}
                                </Picker>
                            </View> */}
                            <TextInput
                                placeholder={I18n.t("name_cow")}
                                placeholderTextColor="#6F6E6E"
                                editable={false}
                                onChangeText={CowName => this.setState({ CowName })}
                                value={this.state.CowName}
                                style={[styles.txtinput, { width: '50%', marginRight: 5 }]}
                            ></TextInput>

                            <TextInput
                                placeholder={I18n.t("act_book_no")}
                                placeholderTextColor="#6F6E6E"
                                editable={false}
                                onChangeText={act_book_no => this.setState({ act_book_no })}
                                value={this.state.act_book_no}
                                style={[styles.txtinput, { width: '50%', marginLeft: 5 }]}
                            ></TextInput>
                        </View>

                        <View style={{ flexDirection: 'row' }}>
                            <Text style={[styles.textitem, { width: '50%' }]}>{I18n.t("ai_ti_da")}</Text>
                            <Text style={[styles.textitem, { width: '50%' }]}>{I18n.t("ai_tec")}</Text>
                        </View>
                        <View style={{ flexDirection: 'row' }}>
                            <TextInput
                                blurOnSubmit={false}
                                placeholder={I18n.t("ai_ti_da")}
                                editable={false}
                                placeholderTextColor="#6F6E6E"
                                onChangeText={ai_ti_da => this.setState({ ai_ti_da })}
                                value={this.state.ai_ti_da}
                                style={[styles.txtinput, { width: '50%', marginRight: 5 }]}
                            ></TextInput>
                            <TextInput
                                placeholder={I18n.t("ai_tec")}
                                placeholderTextColor="#6F6E6E"
                                editable={false}
                                onChangeText={ai_tec => this.setState({ ai_tec })}
                                value={this.state.ai_tec}
                                style={[styles.txtinput, { width: '50%', marginLeft: 5 }]}
                            ></TextInput>
                        </View>

                        <View style={{ flexDirection: 'row' }}>
                            <Text style={[styles.textitem, { width: '50%' }]}>{I18n.t("pd_detec")} *</Text>
                            <Text style={[styles.textitem, { width: '50%' }]}>{I18n.t("pd_date")} *</Text>
                        </View>
                        <View style={{ flexDirection: 'row' }}>
                            <TextInput
                                placeholder={I18n.t("pd_detec")}
                                blurOnSubmit={false}
                                onChangeText={vetcode => this.setState({ vetcode })}
                                placeholderTextColor="#6F6E6E"
                                style={[styles.txtinput, { width: '50%', marginLeft: 5 }]}
                                value={this.state.vetcode}
                            ></TextInput>

                            <DatePicker
                                style={[styles.txtinput_date, { width: '50%', marginLeft: 5 }]}
                                date={this.state.pd_date} //initial date from state
                                mode="date" //The enum of date, datetime and time
                                placeholder={I18n.t("sel_date")}
                                format="YYYY-MM-DD"
                                minDate="2017-01-01"
                                confirmBtnText="Confirm"
                                cancelBtnText="Cancel"
                                customStyles={{
                                    dateIcon: {
                                        position: "absolute",
                                        left: 0,
                                        top: 4,
                                        marginLeft: 10
                                    },
                                    dateInput: {
                                        borderColor: COLOR.PRIMARY,
                                        color: "#696969",
                                        borderWidth: 2,
                                        flex: 1,
                                        height: 50,
                                        justifyContent: "center",
                                        borderRadius: 8,
                                        marginLeft: -5,
                                        marginRight: -20
                                    },
                                    dateText: {
                                        color: "#696969",
                                    }
                                }}
                                onDateChange={(pd_date) => {
                                    this.setState({ pd_date: pd_date, search: false });
                                }}
                            />
                        </View>

                        <View style={{ flexDirection: 'row' }}>
                            <Text style={[styles.textitem, { width: '50%' }]}>{I18n.t("status_prglac")} *</Text>
                            <Text style={[styles.textitem, { width: '50%' }]}>{I18n.t("vet_name")} *</Text>
                        </View>
                        <View style={{ flexDirection: 'row' }}>

                            <View style={[styles.picker_Style, { width: '50%', marginRight: 5 }]}>
                                <RNPickerSelect
                                    placeholder={{ label: I18n.t("dropdown_placeholder"), value: "" }}
                                    items={this.state.PickerHolder_PdInfo["pd_status_data"].map((item, key) => ({ label: item.val_des, value: item.val_id, key: key }))}
                                    onValueChange={(value) =>
                                        this.setState({ status_prglac: value })
                                    }
                                    value={this.state.status_prglac}
                                    ref={(el) => {
                                        this.pdStatusPicker = el;
                                    }}
                                    InputAccessoryView={this.InputAccessoryView}
                                    useNativeAndroidPickerStyle={true}
                                    Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                                    style={{ ...pickerSelectStyles }}
                                />
                            </View>
                            <TextInput
                                placeholder={I18n.t("vet_name")}
                                placeholderTextColor="#6F6E6E"
                                onChangeText={vet_name => this.setState({ vet_name })}
                                value={this.state.vet_name}
                                style={[styles.txtinput, { width: '50%', marginLeft: 5 }]}
                            ></TextInput>
                        </View>


                        <View>
                            <Text style={styles.textitem}>{I18n.t("comments")} </Text>
                            <TextInput
                                multiline={true}
                                placeholder={I18n.t("comments")}
                                blurOnSubmit={false}
                                onChangeText={comments => this.setState({ comments })}
                                placeholderTextColor="#6F6E6E"
                                style={[styles.txtinput, { height: 100 }]}
                                value={this.state.comments}
                            ></TextInput>
                        </View>

                        <View>

                            <Text style={styles.textitem}>
                                {I18n.t("upload_doc")}
                            </Text>
                            <TouchableOpacity onPress={this.selectPhotoTapped.bind(this)}>
                                <View style={styles.ImageContainer}>

                                    {this.state.ImageSource === null ? <Text style={styles.textitem}>{I18n.t("upload_doc")}</Text> :
                                        <Image style={styles.ImageContainer} source={this.state.ImageSource} />
                                    }

                                </View>
                            </TouchableOpacity>

                        </View>

                        <TouchableOpacity
                            style={styles.AllBtn}
                            onPress={this.SubmitFunction}
                        >
                            <Text style={styles.btn_txt}>{I18n.t("submit_btn")}</Text>
                        </TouchableOpacity>

                    </View>
                </ScrollView>
            </SafeAreaView>
        );
    }
}

export default PD_Check;