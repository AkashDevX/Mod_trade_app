import React, { Component } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, Dimensions, Picker ,ScrollView , SafeAreaView } from 'react-native';

import I18n, { getLanguages } from 'react-native-i18n';
import Translation from '../screens/Translation';

import COLOR from '../styles/Color';
import styles from '../styles/Styles';


export default class Register2 extends Component {

    constructor(props) {
        super(props)
        this.state = {
            checked: false,
            AiTecStatus:false,
            TypeHolder:{itemValue: null ,itemIndex:0},
            AiTypeHolder: '',
            VetRangeHolder:''
        }
    }


    toggleAiTecStatus(){
        this.setState({
            AiTecStatus: !this.state.AiTecStatus
        })
    }
    
    render() {

        showAiTech = () => {

            if (this.state.TypeHolder.itemValue == 1) {
                return (
                    <View>
                        <View>
                            <Text style={styles.textitem}> {I18n.t("ai_type")} </Text>
                            <View style={styles.picker_Style}>
                                <Picker
                                    mode="dropdown"
                                    style={styles.pickerStyle}
                                    selectedValue={this.state.AiTypeHolder}
                                   // enabled={this.state.AiTecStatus}
                                    onValueChange={(itemValue, itemIndex) => this.setState({ AiTypeHolder: itemValue })} >

                                    <Picker.Item label={I18n.t("dropdown_placeholder")} value="" />
                                    <Picker.Item label="AI tec" value="1" />
                                    <Picker.Item label="Ai " value="2" />

                                </Picker>
                            </View>
                        </View>
                        <View>
                            <Text style={styles.textitem}>{I18n.t("ai_reg_no")}</Text>
                            <TextInput
                            style={styles.txtinput}
                            onChangeText={Address => this.setState({ Address})}
                            placeholder={I18n.t("ai_reg_no")}
                            placeholderTextColor="#6F6E6E"
                            maxLength={10}>
                        </TextInput>
                        </View>
                        <View>
                            <Text style={styles.textitem}>{I18n.t("vet_range")}</Text>
                            <View style={styles.picker_Style}>
                                <Picker
                                    mode="dropdown"
                                    style={styles.pickerStyle}
                                    selectedValue={this.state.VetRangeHolder}
                                   /// enabled={this.state.AiTecStatus}
                                    onValueChange={(itemValue, itemIndex) => this.setState({ VetRangeHolder: itemValue })} >

                                    <Picker.Item label={I18n.t("dropdown_placeholder")} value="" />
                                    <Picker.Item label="AI tec" value="1" />
                                    <Picker.Item label="Ai " value="2" />

                                </Picker>
                            </View>
                        </View>
                        <View>
                            <Text style={styles.textitem}>{I18n.t("others")}</Text>
                                                    <TextInput
                            style={styles.txtinput}
                            onChangeText={Address => this.setState({ Address})}
                            placeholder={I18n.t("others")}
                            placeholderTextColor="#6F6E6E"
                            maxLength={50}>
                        </TextInput>
                        </View>
                    </View>
                    );
            }else if(this.state.TypeHolder.itemValue == 6){
                return (
                    <View>
                        <Text style={styles.textitem}>{I18n.t("other_txt")}</Text>
                        <TextInput
                            style={styles.txtinput}
                            onChangeText={Address => this.setState({ Address})}
                            placeholder={I18n.t("other_txt")}
                            placeholderTextColor="#6F6E6E"
                            maxLength={30}>
                        </TextInput>
                    </View>
                   
                    );
            }
             else {
                return (null);
            }

        }

        return (
        <SafeAreaView>
            <ScrollView keyboardShouldPersistTaps={'handled'}>
                <View style={styles.mainScreenBox}>
                    <Text style={styles.title}>{I18n.t("r2_heading")}</Text>
                    <View>
                        <Text style={styles.textitem}> {I18n.t("bus_type")}</Text>
                        <View style={styles.picker_Style}>
                                <Picker
                                    mode="dropdown"
                                    style={styles.pickerStyle}
                                    selectedValue={this.state.TypeHolder.itemValue}
                                    onValueChange={(itemValue, itemIndex) => this.setState({ TypeHolder: {itemValue,itemIndex}})} >

                                    <Picker.Item enabled={false} label={I18n.t("dropdown_placeholder")}   value="" />
                                    <Picker.Item label={I18n.t("ai_ser_pro")}  value="1" />
                                    <Picker.Item label={I18n.t("daily_ent")} value="2" />
                                    <Picker.Item label={I18n.t("silage_ent")} value="3" />
                                    <Picker.Item label={I18n.t("fooder_ent")} value="4" />
                                    <Picker.Item label={I18n.t("equ_seller")} value="5" />
                                    <Picker.Item label={I18n.t("other_opt")} value="6" />

                                </Picker>
                        </View>
                    </View>
                        {showAiTech()}

                        <TouchableOpacity style={styles.AllBtn} onPress={() => this.props.navigation.push()}>
                            <Text style={styles.btn_txt}>{I18n.t("submit_btn")}</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.AllBtn1} onPress={() => this.props.navigation.goBack()}>
                            <Text style={styles.btn_txt1}>{I18n.t("previous_btn")}</Text>
                        </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
        );
    }
}

