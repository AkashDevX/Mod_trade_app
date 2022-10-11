import { default as Moment, default as moment } from 'moment';
import React, { Component } from "react";
import { Alert, BackHandler, Keyboard, KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import DatePicker from "react-native-datepicker";
import I18n from "react-native-i18n";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import RNPickerSelect from 'react-native-picker-select';
import Icon from 'react-native-vector-icons/Ionicons';
import { APIUrl } from '../api/APIUrl';
import COLOR from "../styles/Color";
import { pickerSelectStyles } from '../styles/SharedStyles';
import styles from "../styles/Styles";
import Loader from './Loader';
import { localstor } from './LocalStore';


const TIME_PICKER = { heat: 1, general: 2 };
const pickerTimeFormat = "YYYY-MM-DD HH:mm";
class Book_AI extends Component {
    constructor(props) {
        super(props);
        this.state = {

            PickerHolder: {
                // 'cowsnames': [{
                //     catle_id: '',
                //     regno: '',
                //     breed_type: '',
                //     tag_id: '',
                //     cattle_name: 'Select',
                //     catle_dob: '',
                //     preferred_semen:'',
                //     monthly_yield: '',
                //     created_at: '',
                //     created_by:'',
                //     updated_at: '',
                //     edited_by:'' 
                //     }],
                'cowsnames': [],
                'semen': [{ record_id: '', sementype_code: '', sementype_des_en: 'Select' }],
                'technician': [{ ai_regno: '', regno: '', dist_id: '', name: 'Select' }],
                'breed_type': [{
                    breed_type: '',
                    breed_name_en: '',
                    breed_name_si: '',
                    breed_name_ta: '',
                    created_at: '',
                    created_by: '',
                    updated_at: '',
                    edited_by: '',
                    breed_name: 'Select',
                    minimumDate: new Date(),
                }]
            },
            Token: null,
            isLogin: false,
            isLoading: true,
            CowName: null,
            CowId: "",
            uniqueValue: 0,
            Lang: null,
            time_now: '',
            ai_name: '',
            ai_reg_no: '',
            ai_booking_vetcode: '',
            edit_other: true,
            breed_type: '',
            isHeatDatePickerVisible: false,
            isGeneralDatePickerVisible: false,
            first_heat: '',
            req_time: '',
            cowType: null,
            first_heatto: '',
            req_timeto: '',
        };
    }

    getPickerElement = () => {

        if (this.state.Token !== null) {

            fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/get_aibooking_drpdwn", {
                headers: {
                    Authorization: "Bearer" + " " + this.state.Token,
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
            }).then((response) => response.json())
                .then((responseJson) => {
                    if (responseJson.success == true) {
                        this.setState({ isLoading: false, PickerHolder: responseJson.data });
                        // console.log(responseJson.data);
                    }
                    else {
                        Alert.alert("Alert", responseJson.message);
                        this.props.navigation.goBack();
                        this.props.navigation.push('Search_AI');
                    }

                }).catch((error) => {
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
            } else {
                this.setState({ Lang: 'en' });
            }
        });
    }

    saveLang(Sellang) {
        localstor.saveItem('SelLang', Sellang);
    }

    componentDidMount() {

        var that = this;
        var time = moment()
            .utcOffset('+05:30')
            .format(' hh:mm:ss a');

        var hours = new Date().getHours();
        var min = new Date().getMinutes();
        var sec = new Date().getSeconds();

        that.setState({
            time_now: hours + ':' + min + ':' + sec,
            // time_now:time
        });

        const { navigation } = this.props;
        this.focusListener = navigation.addListener("didFocus", () => {
            this.setState(({ uniqueValue }) => ({
                uniqueValue: uniqueValue + 1
            }));
            this.setState({ isLoading: true });
            this.ShowAlertWithDelay();
            this.receiveLang();
            this.receiveToken();
            this.receiveAi_Name();
            this.receiveAi_Reg_no();
            this.receiveAi_booking_vetcode();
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
            this.setState({ sel_ai: this.state.ai_name });
        }, 2000);
    };

    getcowType(type) {
        this.setState({ cowType: type });
        console.log(this.cowType);
        if (type === "new") {
            this.setState({
                CowId: "",
                CowName: '',
                breed_type: '',
                tag_id: '',
                Pre_Semen: '',
                month_yield: '',
                repe_time: '',
                age_year: '',
                cal_date: '',
                first_heat: ''
            });
        }
    }

    getCowDet = (selCowId) => {


        this.setState({ CowId: selCowId, isLoading: true });
        let myApiUrl = APIUrl.webserviceUrl + "/" + this.state.Lang + "/get_ai_det_for_cow/";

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
                        edit_other: false,
                        CowId: responseJson.data.catle_id,
                        CowName: responseJson.data.cattle_name,
                        breed_type: responseJson.data.breed_type,
                        tag_id: responseJson.data.tag_id,
                        Pre_Semen: Number(responseJson.data.preferred_semen),
                        month_yield: responseJson.data.monthly_yield,
                        repe_time: responseJson.data.ai_times_repeated.toString(),
                        age_year: responseJson.data.age.toString(),
                        cal_date: responseJson.data.last_calving_date,
                        first_heat: responseJson.data.first_heat_call,
                    });
                }
                else {
                    this.setState({
                        isLoading: false,
                        edit_other: true,
                        CowId: "",
                        CowName: '',
                        breed_type: '',
                        tag_id: '',
                        Pre_Semen: '',
                        month_yield: '',
                        repe_time: '',
                        age_year: '',
                        cal_date: '',
                        first_heat: '',
                    });
                }
            }).catch((error) => {
                console.error(error);
            });

    }

    SubmitFunction = (e) => {

        this.setState({ isLoading: true });

        const { sel_ai } = this.state;
        const { CowId } = this.state;
        const { CowName } = this.state;
        const { age_year } = this.state;
        const { cal_date } = this.state;
        const { first_heat } = this.state;
        const { repe_time } = this.state;
        const { req_time } = this.state;
        const { Pre_Semen } = this.state;
        const { month_yield } = this.state;
        const { breed_type } = this.state;
        const { tag_id } = this.state;
        const { ai_booking_vetcode } = this.state;

        console.log(Pre_Semen);

        fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/insert_aibooking", {
            method: "POST",
            headers: {
                Authorization: "Bearer" + " " + this.state.Token,
                Accept: "application/json",
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                ai_regno: sel_ai,
                id_of_cow: CowId,
                name_of_cow: CowName,
                age_years: age_year,
                last_calving_date: cal_date,
                first_heat_call: first_heat,
                repeated_time: repe_time,
                time_required: req_time,
                prefered_semen: Pre_Semen,
                monthly_yield: month_yield,
                breed_type: breed_type,
                tag_id: tag_id,
                booking_vetcode: ai_booking_vetcode

            })
        })
            .then(response => response.json())
            .then(responseJson => {
                if (
                    responseJson.success == true
                ) {
                    this.setState({
                        isLoading: false
                    });

                    this.removeAi_Name(e);
                    this.removeAi_Reg_no(e);
                    this.removeAi_booking_vetcode(e);

                    Alert.alert(responseJson.message);
                    this.props.navigation.goBack();
                    this.props.navigation.push("MainScreen");
                    Keyboard.dismiss();
                } else {
                    this.setState({
                        isLoading: false
                    });

                    if (responseJson.errors.id_of_cow) {
                        Alert.alert(
                            responseJson.errors.id_of_cow.toString()
                        );
                    } else if (responseJson.errors.breed_type) {
                        Alert.alert(
                            responseJson.errors.breed_type.toString()
                        );
                    } else if (responseJson.errors.name_of_cow) {
                        Alert.alert(
                            responseJson.errors.name_of_cow.toString()
                        );
                    } else if (responseJson.errors.age_years) {
                        Alert.alert(
                            responseJson.errors.age_years.toString()
                        );
                    } else if (responseJson.errors.last_calving_date) {
                        Alert.alert(
                            responseJson.errors.last_calving_date.toString()
                        );
                    } else if (responseJson.errors.first_heat_call) {
                        Alert.alert(
                            responseJson.errors.first_heat_call.toString()
                        );
                    } else if (responseJson.errors.repeated_time) {
                        Alert.alert(
                            responseJson.errors.repeated_time.toString()
                        );
                    } else if (responseJson.errors.time_required) {
                        Alert.alert(
                            responseJson.errors.time_required.toString()
                        );
                    } else if (responseJson.errors.ai_regno) {
                        Alert.alert(
                            responseJson.errors.ai_regno.toString()
                        );
                    } else {
                        Alert.alert(I18n.t("alrt_req_fied"));
                    }
                }
            })
            .catch(error => {
                console.error(error);
            });
    };

    receiveAi_Name() {

        localstor.retrieveItem('Ai_Name').then((result) => {

            if (result !== null) {
                console.log("AI Name :::" + result)
                this.setState({ ai_name: result });
            } else {
                this.setState({ ai_name: '' });
            }
        });
    }

    receiveAi_Reg_no() {

        localstor.retrieveItem('Ai_Reg_no').then((result) => {

            if (result !== null) {
                this.setState({ ai_reg_no: result });
            } else {
                this.setState({ ai_reg_no: '' });
            }
        });
    }

    receiveAi_booking_vetcode() {

        localstor.retrieveItem('Ai_booking_vetcode').then((result) => {

            if (result !== null) {
                this.setState({ ai_booking_vetcode: result });
                //console.log("ai_booking_vetcode :" + this.state.ai_booking_vetcode);
            } else {
                this.setState({ ai_booking_vetcode: '' });
            }
        });
    }

    removeAi_Name(e) {
        e.preventDefault();
        localstor.removeItem('Ai_Name');
    }

    removeAi_Reg_no(e) {
        e.preventDefault();
        localstor.removeItem('Ai_Reg_no');
    }

    removeAi_booking_vetcode(e) {
        e.preventDefault();
        localstor.removeItem('Ai_booking_vetcode');
    }

    getAIPickerData = () => {
        /*if (this.state.ai_reg_no === this.state.PickerHolder['technician'].map((item, key) => { item.ai_regno })) {
            return { label: this.state.ai_name, value: this.state.ai_reg_no }
        } else {
            return this.state.PickerHolder["technician"].map((item, key) => ({ label: item.name, value: item.ai_regno, key: key }))
        }*/
        return { label: this.state.ai_name, value: this.state.ai_reg_no }
    }

    showDatePicker = (type) => {
        if (type === TIME_PICKER.heat) {
            this.setState({ isHeatDatePickerVisible: true });
        } else if (type === TIME_PICKER.general) {
            this.setState({ isGeneralDatePickerVisible: true });
        }
    };

    hideDatePicker = () => {
        this.setState({ isHeatDatePickerVisible: false, isGeneralDatePickerVisible: false });
    };

    handleHeatTimeConfirm = (date) => {
        let time = new Date();
        time = moment(date).add(12, 'hours').format('YYYY-MM-DD HH:mm');
        Alert.alert("The recommended time for AI is from " + moment(date).add(8, 'hours').format('YYYY-MM-DD HH:mm') + "hrs to " + moment(date).add(12, 'hours').format('YYYY-MM-DD HH:mm') + "hrs.");
        this.hideDatePicker();
        const formattedDate = this.formatedDate(date);
        this.setState({ first_heat: formattedDate, first_heatto: date, search: false });
        this.setState({ minimumDate: date });
        this.setState({ req_time: '' });
    };

    handleGeneralTimeConfirm = (date) => {

        if (date.getTime() > this.state.first_heatto.getTime()) {
            this.hideDatePicker();
            const formattedDate = this.formatedDate(date);
            this.setState({ req_time: formattedDate, search: false });
        } else {
            Alert.alert("Required time must later than time of observing heat");
        }

    };

    formatedDate = (date) => {
        const localDate = Moment(date);
        const formattedDate = localDate.format(pickerTimeFormat);
        return formattedDate;
    }


    render() {
        const keyboardVerticalOffset = Platform.OS === 'ios' ? 90 : 0
        const { isHeatDatePickerVisible, isGeneralDatePickerVisible, first_heat, req_time } = this.state;
        const dayHeat = first_heat === '' ? new Date() : Moment(first_heat).toDate();
        const dayGeneral = req_time === '' ? new Date() : Moment(req_time).toDate();
        return (
            <SafeAreaView>
                <Loader isLoading={this.state.isLoading} />
                {/* <Loader isLoading={false} /> */}
                <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : null}
                    keyboardVerticalOffset={keyboardVerticalOffset}>
                    <ScrollView keyboardShouldPersistTaps={'handled'}>
                        <View style={styles.mainScreenBox}>
                            <Text style={styles.title}>{I18n.t("book_ai")}</Text>

                            <View>
                                <Text style={styles.textitem}>{I18n.t("sel_ai")} *</Text>
                                <View style={styles.picker_Style}>
                                    <RNPickerSelect
                                        placeholder={{}}
                                        items={this.getAIPickerData()}
                                        onValueChange={(value) =>
                                            this.setState({ sel_ai: value })
                                        }
                                        value={this.state.sel_ai}
                                        ref={(el) => {
                                            this.selAIPicker = el;
                                        }}
                                        InputAccessoryView={this.InputAccessoryView}
                                        useNativeAndroidPickerStyle={true}
                                        Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                                        style={{ ...pickerSelectStyles }}
                                    />
                                </View>
                            </View>

                            <View style={{ flexDirection: 'row' }}>
                                <Text style={[styles.textitem, { width: '50%' }]}> {I18n.t("select_cow_type")} *</Text>

                            </View>
                            <View style={{ flexDirection: 'row' }}>
                                <View style={[styles.picker_Style, { width: '50%', marginRight: 5 }]}>
                                    <RNPickerSelect
                                        onValueChange={(value) => this.getcowType(value)}
                                        items={[
                                            { label: '1st AI', value: 'new' },
                                            { label: 'AI Previously done', value: 'reg' },
                                        ]}
                                    />
                                </View>
                            </View>

                            {this.state.cowType !== null ? (
                                <View>
                                    {this.state.cowType === "reg" ? (
                                        <View>
                                            <View style={{ flexDirection: 'row' }}>
                                                <Text style={[styles.textitem, { width: '50%' }]}>{I18n.t("name_cow")} *</Text>
                                            </View>
                                            <View style={{ flexDirection: 'row' }}>
                                                <View style={[styles.picker_Style, { width: '50%', marginRight: 5 }]}>
                                                    <RNPickerSelect
                                                        placeholder={{ label: I18n.t("dropdown_placeholder"), value: "" }}
                                                        items={this.state.PickerHolder["cowsnames"].map((item, key) => ({ label: item.cattle_name, value: item.catle_id, key: key }))}
                                                        onValueChange={(value) =>
                                                            this.getCowDet(value)
                                                        }
                                                        value={this.state.CowId}
                                                        ref={(el) => {
                                                            this.cowNamePicker = el;
                                                        }}
                                                        InputAccessoryView={this.InputAccessoryView}
                                                        useNativeAndroidPickerStyle={true}
                                                        Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                                                        style={{ ...pickerSelectStyles }}
                                                    />
                                                </View>
                                            </View>
                                        </View>
                                    ) : null}


                                    <View style={{ flexDirection: 'row' }}>
                                        <Text style={[styles.textitem, { width: '50%' }]}>{I18n.t("breed_type")} *</Text>
                                    </View>

                                    <View style={{ flexDirection: 'row' }}>
                                        <View style={[styles.picker_Style, { width: '50%', marginRight: 5 }]}>
                                            <RNPickerSelect
                                                disabled={!this.state.edit_other}
                                                placeholder={{ label: I18n.t("dropdown_placeholder"), value: "" }}
                                                items={this.state.PickerHolder["breed_type"].map((item, key) => ({ label: item.breed_name, value: item.breed_type, key: key }))}
                                                onValueChange={(value) =>
                                                    this.setState({ breed_type: value })
                                                }
                                                value={this.state.breed_type}
                                                ref={(el) => {
                                                    this.breedTypePicker = el;
                                                }}
                                                InputAccessoryView={this.InputAccessoryView}
                                                useNativeAndroidPickerStyle={true}
                                                Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                                                style={{ ...pickerSelectStyles }}
                                            />
                                        </View>
                                    </View>

                                    <View style={{ flexDirection: 'row' }}>

                                        <Text style={[styles.textitem, { width: '50%' }]}>{I18n.t("name_cow")}</Text>
                                        <Text style={[styles.textitem, { width: '50%' }]}>{I18n.t("repe_time")} *</Text>
                                    </View>

                                    <View style={{ flexDirection: 'row' }}>
                                        <TextInput
                                            blurOnSubmit={false}
                                            placeholder={I18n.t("name_cow")}
                                            editable={this.state.edit_other}
                                            placeholderTextColor="#6F6E6E"
                                            onChangeText={CowName => this.setState({ CowName })}
                                            value={this.state.CowName}
                                            style={[styles.txtinput, { width: '50%', marginRight: 5 }]}
                                        >
                                        </TextInput>
                                        <TextInput
                                            placeholder={I18n.t("repe_time")}
                                            keyboardType="numeric"
                                            placeholderTextColor="#6F6E6E"
                                            onChangeText={repe_time => this.setState({ repe_time })}
                                            value={this.state.repe_time}
                                            style={[styles.txtinput, { width: '50%', marginLeft: 5 }]}
                                        ></TextInput>
                                    </View>

                                    <View style={{ flexDirection: 'row' }}>
                                        <Text style={[styles.textitem, { width: '50%' }]}>{I18n.t("tag_id")}</Text>
                                        <Text style={[styles.textitem, { width: '50%' }]}>{I18n.t("age_year")} *</Text>
                                    </View>

                                    <View style={{ flexDirection: 'row' }}>
                                        <TextInput
                                            blurOnSubmit={false}
                                            editable={this.state.edit_other}
                                            placeholder={I18n.t("tag_id")}
                                            placeholderTextColor="#6F6E6E"
                                            onChangeText={tag_id => this.setState({ tag_id })}
                                            value={this.state.tag_id}
                                            style={[styles.txtinput, { width: '50%', marginRight: 5 }]}
                                        ></TextInput>
                                        <TextInput
                                            placeholder={I18n.t("age_year")}
                                            editable={this.state.edit_other}
                                            keyboardType="numeric"
                                            placeholderTextColor="#6F6E6E"
                                            onChangeText={age_year => this.setState({ age_year })}
                                            value={this.state.age_year}
                                            style={[styles.txtinput, { width: '50%', marginLeft: 5 }]}
                                        ></TextInput>
                                    </View>

                                    <View style={{ flexDirection: 'row' }}>
                                        <Text style={[styles.textitem, { width: '50%' }]}>{I18n.t("yield")}</Text>
                                    </View>

                                    <View style={{ flexDirection: 'row' }}>
                                        <TextInput
                                            placeholder={I18n.t("yield")}
                                            editable={this.state.edit_other}
                                            keyboardType="numeric"
                                            autoCapitalize="words"
                                            placeholderTextColor="#6F6E6E"
                                            onChangeText={month_yield => this.setState({ month_yield })}
                                            value={this.state.month_yield}
                                            style={[styles.txtinput, { width: '100%' }]}
                                        ></TextInput>
                                    </View>
                                </View>
                            ) : null}


                            <View style={{ flexDirection: 'row' }}>
                                <Text style={[styles.textitem, { width: '100%' }]}>{I18n.t("cal_date")}</Text>
                            </View>
                            <View style={{ flexDirection: 'row' }}>
                                <DatePicker
                                    style={[styles.txtinput_date, { width: '100%' }]}
                                    date={this.state.cal_date} //initial date from state
                                    mode="date" //The enum of date, datetime and time
                                    placeholder={I18n.t("sel_date")}
                                    format="YYYY-MM-DD"
                                    minDate="2017-01-01"
                                    // disabled={!this.state.edit_other}
                                    // maxDate={this.state.date_max_fr}
                                    //  androidMode="spinner"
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
                                        },
                                    }}
                                    onDateChange={(cal_date) => {
                                        this.setState({ cal_date: cal_date, search: false });
                                    }}
                                />

                            </View>

                            <View style={{ flexDirection: 'row' }}>
                                <Text style={[styles.textitem, { width: '50%' }]}>{I18n.t("pre_")}</Text>
                                <Text style={[styles.textitem, { width: '50%' }]}>{I18n.t("first_date")} *</Text>
                            </View>
                            <View style={{ flexDirection: 'row' }}>
                                <View style={[styles.picker_Style, { width: '50%', marginRight: 5 }]}>
                                    <RNPickerSelect
                                        disabled={!this.state.edit_other}
                                        placeholder={{ label: I18n.t("dropdown_placeholder"), value: "" }}
                                        items={this.state.PickerHolder["semen"].map((item, key) => ({ label: item.sementype_des_en, value: item.record_id, key: key }))}
                                        onValueChange={(value) =>
                                            this.setState({ Pre_Semen: value })
                                        }
                                        value={this.state.Pre_Semen}
                                        ref={(el) => {
                                            this.semenPicker1 = el;
                                        }}
                                        InputAccessoryView={this.InputAccessoryView}
                                        useNativeAndroidPickerStyle={true}
                                        Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                                        style={{ ...pickerSelectStyles }}
                                    />
                                </View>
                                <TouchableOpacity onPress={() => this.showDatePicker(TIME_PICKER.heat)} style={{ width: '50%' }}>
                                    <View pointerEvents="none">
                                        <DatePicker
                                            style={[styles.txtinput_date, { width: '100%' }]}
                                            date={this.state.first_heat} //initial date from state
                                            mode="date" //The enum of date, datetime and time
                                            placeholder={I18n.t("sel_time")}
                                            format={'YYYY-MM-DD HH:mm'}
                                            // disabled={!this.state.edit_other}
                                            // minDate="2017-01-01"
                                            // maxDate={this.state.date_max_fr}
                                            // androidMode="spinner"
                                            confirmBtnText="Confirm"
                                            cancelBtnText="Cancel"
                                            customStyles={{
                                                dateIcon: {
                                                    position: "absolute",
                                                    left: 10,
                                                    top: 4,
                                                },
                                                dateInput: {
                                                    borderColor: COLOR.PRIMARY,
                                                    color: "#696969",
                                                    borderWidth: 2,
                                                    flex: 1,
                                                    height: 50,
                                                    justifyContent: "center",
                                                    borderRadius: 8,
                                                    marginLeft: 0,
                                                    marginRight: -20
                                                },
                                                dateText: {
                                                    color: "#696969",
                                                }
                                            }}

                                        />
                                    </View>
                                </TouchableOpacity>

                            </View>

                            <View style={{ flexDirection: 'row' }}>

                                <Text style={[styles.textitem, { width: '50%' }]}>{I18n.t("req_time")} *</Text>
                            </View>

                            <View style={{ flexDirection: 'row' }}>
                                <TouchableOpacity onPress={() => this.showDatePicker(TIME_PICKER.general)} style={{ width: '100%' }}>
                                    <View pointerEvents="none">
                                        <DatePicker
                                            style={[styles.txtinput_date, { width: '100%' }]}
                                            date={this.state.req_time} //initial date from state
                                            mode="date" //The enum of date, datetime and time
                                            placeholder={I18n.t("sel_time")}

                                            format={'YYYY-MM-DD HH:mm'}
                                            // format={'HH:mm'}
                                            // maxDate={this.state.date_max_fr}
                                            // androidMode="spinner"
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
                                            onDateChange={(req_time) => {
                                                this.setState({ req_time: req_time, search: false });
                                            }}
                                        />
                                    </View>
                                </TouchableOpacity>
                            </View>

                            <TouchableOpacity
                                style={styles.AllBtn}
                                onPress={e => { this.SubmitFunction(e) }}
                            >
                                <Text style={styles.btn_txt}>{I18n.t("submit_btn")}</Text>
                            </TouchableOpacity>

                        </View>
                    </ScrollView>
                </KeyboardAvoidingView>
                <DateTimePickerModal
                    isVisible={isHeatDatePickerVisible}
                    mode="datetime"
                    locale="en_GB"
                    is24Hour={true}
                    date={dayHeat}
                    onConfirm={this.handleHeatTimeConfirm}
                    onCancel={this.hideDatePicker}
                />
                <DateTimePickerModal
                    isVisible={isGeneralDatePickerVisible}
                    mode="datetime"
                    locale="en_GB"
                    is24Hour={true}
                    minimumDate={this.state.minimumDate}
                    date={dayGeneral}
                    onConfirm={this.handleGeneralTimeConfirm}
                    onCancel={this.hideDatePicker}
                />
            </SafeAreaView>
        );
    }
}

export default Book_AI;