import { Animated, Image, YellowBox } from 'react-native';
import React, { Component } from 'react';


class SplashScreen extends Component {
    constructor() {
        super();
        YellowBox.ignoreWarnings([
            'Warning: Each child in a list should have a unique "key" prop'
        ]);
    }

    state = {
        animation: new Animated.Value(0)
    }

    componentDidMount() {
        setTimeout(() => {
            this.load();
        }, 3000);
        Animated.spring(
            this.state.animation,
            {
                toValue: 300,
                duration: 2000,
                friction: 0.5,
                tention: 20
            }
        ).start();
    }

    load = () => {
        this.props.navigation.push("MainScreen");
    };

    render() {
        const animationStyles = {
            transform: [
                { translateY: this.state.animation }
            ]
        };

        return (
            <Animated.View style={[objectStyles.object, animationStyles]}>
                <Image
                    source={require("../assets/mod_splash.png")}
                />
            </Animated.View>
        );
    }
}

const objectStyles = {
    object: {
        marginLeft: '27%',
        marginTop: '15%',
        width: 100,
        height: 100
    }
}

export default SplashScreen;
