import React, { useState } from "react";
import { SafeAreaView, ScrollView, TouchableOpacity, View} from "react-native";
import Text from "../../../components/Text";
import styled from "styled-components/native";
import Input from "../../../components/Input";
import Spacer from "../../../components/Spacer";
import THEME from "../../../theme/theme";
import Button from "../../../components/Button";
import DropdownInput from "../../../components/DropdownInput";
import { MaterialIcons } from "@expo/vector-icons";
import InputForScale from "../../../components/InputForScale";
import ModalView from "../../../components/ModalView";
import {useNavigation} from "@react-navigation/native";
import Tab from "../../../components/Tab";

const HomeScreen = () => {
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedGender, setSelectedGender] = useState(null);
    const [dropdownValueObjectiv, setDropdownValueObjectiv] = useState("");
    const [dropdownValueType, setDropdownValueType] = useState("");
    const [percentageValue, setPercentageValue] = useState("");
    const [percentageValueDailyMovement, setPercentageValueDailyMovement] = useState("");
    const [levelTraining, setLevelTraining] = useState("");
    const [trainingHours, setTrainingHours] = useState("");

    const [age, setAge] = useState("");
    const [additionalValue, setAdditionalValue] = useState("");
    const [showAdditionalFields, setShowAdditionalFields] = useState(false);
    const [calculatedValue, setCalculatedValue] = useState("");

    const [weight, setWeight] = useState("");
    const [MB, setMB] = useState(0);
    const [MBN, setMBN] = useState(0);
    const [MBNNoTraining, setMBNNoTraining] = useState(0);

    const [proteinPerKg, setProteinPerKg] = useState("");
    const [fatPerKg, setFatPerKg] = useState(0);
    const [carbsPerKg, setCarbsPerKg] = useState(0);

    const [showProteinInput, setShowProteinInput] = useState(false);
    const [proteinTotal, setProteinTotal] = useState(0);
    const [fatTotal, setFatTotal] = useState(0);
    const [carbsTotal, setCarbsTotal] = useState(0);
    const [carbsTotalNoTraining, setCarbsTotalNoTraining] = useState(0);

    const navigation = useNavigation();
    const [selectedTab, setSelectedTab] = useState(null);
    const [showTabs, setShowTabs] = useState(false);


    const handleGeneratePlan = () => {
        setShowProteinInput(true);
    };


    // Functia pentru a trata schimbarea greutății
    const handleWeightChange = (value) => {
        setWeight(value);
    };

    // Functia pentru a calcula MB și MBN
    // const calculateMB = () => {
    //     const weightValue = parseFloat(weight);
    //     if (!isNaN(weightValue) && weightValue > 0) {
    //         return weightValue * 24;
    //     } else {
    //         alert("Introduceți o greutate validă!");
    //         return null;
    //     }
    // };

    // Functia pentru a trata schimbarea varstei
    const handleAgeChange = (value) => {
        setAge(value);
    };

    // Functia pentru a trimite input-ul (dupa apasarea "Enter")
    const handleAgeSubmit = () => {
        const numericValue = parseInt(age, 10);

        if (numericValue < 18) {
            setShowAdditionalFields(true);
            setAdditionalValue("");
        } else if (numericValue > 30) {
            const calculated = Math.floor((numericValue - 30) / 10) * 10 + 10;
            setCalculatedValue(calculated);
            setShowAdditionalFields(true);
        } else {
            setShowAdditionalFields(false);
            setCalculatedValue("");
        }
    };

    const generateCalories = () => {
        // Validare completă a tuturor câmpurilor
        const weightValue = parseFloat(weight);
        const ageValue = parseInt(age, 10);
        const dailyMoveValue = parseInt(percentageValueDailyMovement, 10);
        const trainingIntensityValue = parseInt(levelTraining, 10);
        const trainingHoursValue = parseFloat(trainingHours);
        const objectivePercentageValue = parseFloat(percentageValue);

        // Validare greutate
        if (isNaN(weightValue) || weightValue <= 0) {
            alert("Introduceți o greutate validă!");
            return;
        }

        // Validare vârstă
        if (isNaN(ageValue) || ageValue <= 0) {
            alert("Introduceți o vârstă validă!");
            return;
        }

        // Validare gender
        if (!selectedGender) {
            alert("Selectați genul!");
            return;
        }

        // Validare obiectiv
        if (!dropdownValueObjectiv) {
            alert("Selectați un obiectiv!");
            return;
        }

        // Validare procent pentru obiectiv (când este necesar)
        if ((dropdownValueObjectiv === "scadere" || dropdownValueObjectiv === "crestere")) {
            if (isNaN(objectivePercentageValue) || objectivePercentageValue < 10 || objectivePercentageValue > 20) {
                alert(`Procentul pentru ${dropdownValueObjectiv} trebuie să fie între 10 și 20!`);
                return;
            }
        }

        // Validare activitate zilnică
        if (isNaN(dailyMoveValue) || dailyMoveValue < 10 || dailyMoveValue > 30) {
            alert("Activitatea zilnică trebuie să fie între 10 și 30!");
            return;
        }

        // Validare intensitate antrenament (opțional - poate fi gol)
        if (levelTraining !== "" && (isNaN(trainingIntensityValue) || trainingIntensityValue < 4 || trainingIntensityValue > 7)) {
            alert("Intensitatea antrenament trebuie să fie între 4 și 7!");
            return;
        }

        // Validare ore antrenament (doar dacă intensitatea este completată)
        if (levelTraining !== "" && (isNaN(trainingHoursValue) || trainingHoursValue <= 0)) {
            alert("Introduceți un număr valid de ore de antrenament!");
            return;
        }

        // Validare tip somatic
        if (!dropdownValueType) {
            alert("Selectați tipul somatic!");
            return;
        }

        // Dacă toate validările au trecut, continuă cu calculul
        // Calcul MB
        const mbValue = weightValue * 24;
        setMB(mbValue);

        // Calcul MBN inițial (fără modificări)
        let mbnValue = mbValue;

        // Logica pentru vârsta
        if (ageValue < 18) {
            const percentage = parseFloat(additionalValue);
            if (!isNaN(percentage)) {
                const addedValue = (percentage / 100) * mbValue;
                mbnValue += addedValue;
            }
        } else if (ageValue > 30) {
            const percentage = parseFloat(calculatedValue);
            if (!isNaN(percentage)) {
                const deductedValue = (percentage / 100) * mbValue;
                mbnValue -= deductedValue;
            }
        }

        // Logica pentru Gender
        if (selectedGender === "Femeie") {
            const genderDeduction = (10 / 100) * mbValue;
            mbnValue -= genderDeduction;
        }

        // Logica pentru Obiectiv
        if (dropdownValueObjectiv === "scadere") {
            const objectiveDeduction = (objectivePercentageValue / 100) * mbValue;
            mbnValue -= objectiveDeduction;
        } else if (dropdownValueObjectiv === "crestere") {
            const objectiveAddition = (objectivePercentageValue / 100) * mbValue;
            mbnValue += objectiveAddition;
        }

        // Logica pentru Activitatea zilnica
        const dailyMoveAddition = (dailyMoveValue / 100) * mbValue;
        mbnValue += dailyMoveAddition;

        // Logica pentru Intensitatea antrenament (doar dacă este completată)
        let trainingCalories = 0;
        if (levelTraining !== "" && trainingHours !== "") {
            trainingCalories = trainingIntensityValue * trainingHoursValue * weightValue;
            mbnValue += trainingCalories;
        }

        // Logica pentru tipul somatic
        if (dropdownValueType === "Ectomorf") {
            const somaticAdjustment = (5 / 100) * mbValue;
            mbnValue += somaticAdjustment;
        } else if (dropdownValueType === "Endomorf") {
            const somaticAdjustment = (5 / 100) * mbValue;
            mbnValue -= somaticAdjustment;
        }

        setMBNNoTraining(mbnValue - trainingCalories);
        setMBN(mbnValue);


        setModalVisible(true);
    };

    // Functia pentru calcularea macronutrientilor
    const calculateMacros = () => {
        const weightValue = parseFloat(weight); // Conversie greutate
        const proteinValue = parseFloat(proteinPerKg); // Conversie proteine

        // Verificăm dacă valorile sunt valide
        if (!isNaN(weightValue) && weightValue > 0 && !isNaN(proteinValue) && proteinValue > 0) {
            // Calcul calorii din proteine
            const CP = proteinValue * weightValue * 4;

            // Calcul grăsimi (jumătate din proteine/kg)
            const fatValue = proteinValue / 2;
            const GP = fatValue * weightValue * 9;
            setFatPerKg(fatValue.toFixed(1)); // Actualizăm grăsimile

            // Calculăm macronutrienții pentru ambele scenarii
            const finalProteinTotal = proteinValue * weightValue;
            const finalFatTotal = fatValue * weightValue;

            // Pentru scenariul cu antrenament (MBN)
            const remainingCaloriesWithTraining = MBN - CP - GP;
            const carbsValueWithTraining = remainingCaloriesWithTraining / 4 / weightValue;
            const finalCarbsTotalWithTraining = carbsValueWithTraining * weightValue;

            // Pentru scenariul fără antrenament (MBNNoTraining)  
            const remainingCaloriesNoTraining = MBNNoTraining - CP - GP;
            const carbsValueNoTraining = remainingCaloriesNoTraining / 4 / weightValue;
            const finalCarbsTotalNoTraining = carbsValueNoTraining * weightValue;

            // Setăm valorile pentru afișare
            setProteinTotal(finalProteinTotal);
            setFatTotal(finalFatTotal);
            setFatPerKg(fatValue.toFixed(1));
            
            // Pentru tab-ul "Calorii" (cu antrenament)
            setCarbsTotal(finalCarbsTotalWithTraining);
            setCarbsPerKg(carbsValueWithTraining.toFixed(1));
            
            // Pentru tab-ul "Calorii fara sport" (fără antrenament)
            setCarbsTotalNoTraining(finalCarbsTotalNoTraining);

            // Verificare formula pentru ambele scenarii (pentru debugging dacă e necesar)
            const totalCalculatedCaloriesWithTraining = (finalCarbsTotalWithTraining * 4) + (finalFatTotal * 9) + (finalProteinTotal * 4);
            const totalCalculatedCaloriesNoTraining = (finalCarbsTotalNoTraining * 4) + (finalFatTotal * 9) + (finalProteinTotal * 4);
            
            // Console logs comentate pentru performanță - pot fi decomentate pentru debugging
            // console.log("=== VERIFICARE CALCUL CU ANTRENAMENT ===");
            // console.log("Calorii target (MBN):", MBN);
            // console.log("Total calculat cu antrenament:", totalCalculatedCaloriesWithTraining, "cal");
            // console.log("=== VERIFICARE CALCUL FĂRĂ ANTRENAMENT ===");
            // console.log("Calorii target (MBNNoTraining):", MBNNoTraining);  
            // console.log("Total calculat fără antrenament:", totalCalculatedCaloriesNoTraining, "cal");
        } else {
            alert("Introduceți valori valide pentru greutate și proteine!");
        }
    };




    return (
        <Container>
            <ScrollView showsVerticalScrollIndicator={false} // Hides the vertical scrollbar
                        showsHorizontalScrollIndicator={false} // Hides the horizontal scrollbar (if scrolling horizontally)
                        style={{ flex: 1 }}>
                <InputForScale
                    label={"Greutatea"}
                    placeholder={"Introdu greutatea (Kg)"}
                    icon={"scale-bathroom"}
                    infotext={"Introduceți greutatea în kilograme pentru a calcula corect valorile."}
                    infotext2={"Dacă greutatea de pe cântar include zecimale, utilizați punctul . pentru separare (exemplu: 80.2)."}
                    value={weight}
                    returnKeyType="done"
                    onChangeText={handleWeightChange}
                />

                <Spacer size={10} />

                <AgeContainer>
                    <AgeInputWrapper fullWidth={!showAdditionalFields}>
                        <Input
                            label={"Vârsta"}
                            placeholder={"Introdu vârsta"}
                            infotext={"Trebuie sa introduci varsta din buletin."}
                            value={age}
                            onChangeText={handleAgeChange}
                            onSubmitEditing={handleAgeSubmit}
                            returnKeyType="done"
                            icon={"cake"}
                        />
                    </AgeInputWrapper>

                    {showAdditionalFields && (
                        <AdditionalInputWrapper>
                            {age < 18 && (
                                <Input
                                    label={"Adaugă procent"}
                                    placeholder={"Introduceți procentul"}
                                    infotext={"În acest câmp trebuie introdus un procent între 20 și 30:"}
                                    infotext2={" - 20 (21, 22, ... , 30) reprezintă o adăugare de 20% din Metabolismul Bazal (MB)."}
                                    infotext3={" - Valori intermediare pot fi alese în funcție de scopul fiecărui copil."}
                                    infotext4={"Această rubrică este destinată copiilor sub 18 ani, care au un metabolism mai rapid. Din acest motiv, se adaugă un procent mai mare pentru a calcula corect caloriile finale."}
                                    value={additionalValue}
                                    onChangeText={setAdditionalValue}
                                    icon={"edit"}
                                />
                            )}
                            {age > 30 && (
                                <ReadonlyInputWrapper>

                                    <Input
                                        label={"Scădere procent"}
                                        value={calculatedValue.toString()}
                                        editable={false}
                                        isReadonly={true}
                                    />

                                </ReadonlyInputWrapper>
                            )}
                        </AdditionalInputWrapper>
                    )}
                </AgeContainer>

                <Spacer size={10} />

                <Text>Gender</Text>
                <Spacer size={10} />
                <GenderContainer>
                    <GenderOption
                        selected={selectedGender === "Barbat"}
                        onPress={() => setSelectedGender("Barbat")}
                    >
                        <IconTextWrapper>
                            <MaterialIcons
                                name="male"
                                size={24}
                                color={selectedGender === "Barbat" ? THEME.third : THEME.text}
                            />
                            <Spacer size={5} />
                            <GenderText selected={selectedGender === "Barbat"}>Bărbat</GenderText>
                        </IconTextWrapper>
                    </GenderOption>
                    <Spacer size={10} />
                    <GenderOption
                        selected={selectedGender === "Femeie"}
                        onPress={() => setSelectedGender("Femeie")}
                    >
                        <IconTextWrapper>
                            <MaterialIcons
                                name="female"
                                size={24}
                                color={selectedGender === "Femeie" ? THEME.third : THEME.text}
                            />
                            <Spacer size={5} />
                            <GenderText selected={selectedGender === "Femeie"}>Femeie</GenderText>
                        </IconTextWrapper>
                    </GenderOption>
                </GenderContainer>

                <Spacer size={10} />

                <DropdownPercentageContainer>
                    <DropdownWrapper dropdownOnly={dropdownValueObjectiv === "mentinere" || dropdownValueObjectiv === ""}>
                        <DropdownInput
                            label="Selectează un obiectiv"
                            value={dropdownValueObjectiv}
                            onValueChange={(value) => {
                                setDropdownValueObjectiv(value);
                                if (value === "mentinere") {
                                    setPercentageValue("");
                                }
                            }}
                            options={[
                                { label: "Scădere în greutate", value: "scadere" },
                                { label: "Menținere", value: "mentinere" },
                                { label: "Creștere în masă musculară", value: "crestere" },
                            ]}
                            icon="flag"
                        />
                    </DropdownWrapper>
                    {(dropdownValueObjectiv === "scadere" || dropdownValueObjectiv === "crestere") && (
                        <PercentageWrapper>
                            <Input
                                label={`Procent pentru ${dropdownValueObjectiv}`}
                                placeholder={"ex. 20"}
                                infotext={"În această secțiune trebuie introduse valori între 10 și 20:"}
                                infotext2={"- 10 (11, 12, .... , 20) indică o creștere sau reducere de 10% din Metabolismul Bazal (MB) pentru ajustarea caloriilor."}
                                infotext3={"- Valoarea depinde de scopul fiecărei persoane (durata dorită pentru slăbire sau creștere în greutate) și trebuie analizată înainte de a fi completată în câmp."}
                                value={percentageValue}
                                onChangeText={setPercentageValue}
                                icon={"percent"}
                            />
                        </PercentageWrapper>
                    )}
                </DropdownPercentageContainer>

                <Input
                    label={"Activitatea zilnică"}
                    placeholder={"Procent activitate"}
                    infotext={"În acest câmp trebuie introduse valori între 10 și 30:"}
                    infotext2={"- 10 reprezintă o persoană inactivă, care face mai puțin de 5000 de pași pe zi și nu este solicitată mental."}
                    infotext3={"- 30 reprezintă o persoană foarte activă (excluzând antrenamentele fizice) și care este supusă unui nivel ridicat de stres mental."}
                    icon={"directions-walk"}
                    value={percentageValueDailyMovement}
                    onChangeText={setPercentageValueDailyMovement}
                />

                <Spacer size={10} />

                <AntrenamentContainer>
                    <AntrenamentPropContainer>
                        <Input
                            label={"Intensitatea antrenament (4-7)"}
                            placeholder={"Nivel intensitate"}
                            infotext={"În această coloană trebuie introdus un număr întreg între 4 și 7:"}
                            infotext2={"- 4 indică un antrenament ușor."}
                            infotext3={"- 7 indică un antrenament foarte intens și complex."}
                            icon={"fitness-center"}
                            value={levelTraining}
                            onChangeText={setLevelTraining}
                        />
                    </AntrenamentPropContainer>
                    <AntrenamentPropContainer>
                        <Input
                            label={"Ore antrenament"}
                            placeholder={"Număr ore"}
                            infotext={"În acest câmp se introduce numărul de ore dedicate antrenamentului. Notează astfel:"}
                            infotext2={"- Dacă persoana se antrenează 1 oră, introdu 1."}
                            infotext3={"- Dacă se antrenează 1 oră și 30 de minute, introdu 1.5."}
                            icon={"schedule"}
                            value={trainingHours}
                            onChangeText={setTrainingHours}
                        />
                    </AntrenamentPropContainer>
                </AntrenamentContainer>

                <Spacer size={10} />

                <DropdownInput
                    label="Tipul somatic"
                    value={dropdownValueType}
                    infotext={"În acest câmp trebuie să alegi tipul somatic al persoanei pentru care se face calculul. Iată ce înseamnă fiecare tip somatic:"}
                    infotext2={" - Ectomorf: Persoană care se îngrașă foarte greu."}
                    infotext3={" - Mezomorf: Persoană care trece cu ușurință între slăbit și îngrășat."}
                    infotext4={" - Endomorf: Persoană care slăbește foarte greu."}
                    onValueChange={(value) => setDropdownValueType(value)}
                    options={[
                        { label: "Ectomorf", value: "Ectomorf" },
                        { label: "Mezomorf", value: "Mezomorf" },
                        { label: "Endomorf", value: "Endomorf" },
                    ]}
                    icon="person"
                />

                <Spacer size={10} />

                <Button title={"Generează-ți caloriile"} onPress={generateCalories} />

                <ModalView visible={modalVisible} setVisible={setModalVisible}>
                    <ContainerModal>
                        <Input
                            label={"Calorii"}
                            icon={"schedule"}
                            value={MBN.toFixed(0)}
                            editable={false}
                            isReadonly={true}
                        />
                        <Spacer size={10}/>
                        <Input
                            label={"Proteine / Kg"}
                            placeholder={"Scrie un nr de proteine"}
                            icon={"fitness-center"}
                            value={proteinPerKg}
                            onChangeText={(value) => setProteinPerKg(value)}
                            onSubmitEditing={calculateMacros}
                            returnKeyType="done"
                        />


                        <Spacer size={10}/>
                        <Input
                            label={"Grăsimi / Kg"}
                            placeholder={"Automat calculat"}
                            icon={"schedule"}
                            value={fatPerKg}
                            editable={false}
                            isReadonly={true}
                        />
                        <Spacer size={10}/>
                        <Input
                            label={"Carbohidrați / Kg"}
                            placeholder={"Automat calculat"}
                            icon={"schedule"}
                            value={carbsPerKg}
                            editable={false}
                            isReadonly={true}
                        />
                        <Spacer size={30}/>
                        {/*{!showTabs && (*/}
                            <Button title={"Generează-ți planul de mese"} onPress={() => {
                                // Afișează tabs doar dacă există antrenament
                                if (levelTraining !== "" && trainingHours !== "") {
                                    setShowTabs(true);
                                    setSelectedTab(null);
                                } else {
                                    setShowTabs(false);
                                }
                                setModalVisible(false);
                                handleGeneratePlan();
                            }}/>
                        {/*)}*/}
                    </ContainerModal>
                </ModalView>
                {/* Afișare rezultate fără tabs când nu există antrenament */}
                {!showTabs && showProteinInput && (
                    <>
                        <Spacer size={20} />
                        <InputForScale
                            label={"Calorii"}
                            icon={"battery-high"}
                            value={MBN.toFixed(0).toString()}
                            editable={false}
                            isReadonly={true}
                        />
                        <Spacer size={10} />
                        <MacroContainer>
                            <MacroPropContainer>
                                <InputForScale
                                    label={"Proteine Total"}
                                    icon={"egg"}
                                    value={proteinTotal.toFixed(0).toString()}
                                    editable={false}
                                    isReadonly={true}
                                />
                            </MacroPropContainer>
                            <Spacer size={5} />
                            <AntrenamentPropContainer>
                                <MacroPropContainerKG>
                                    <InputForScale
                                        label={"Proteine / Kg"}
                                        icon={"egg-outline"}
                                        value={proteinPerKg}
                                        editable={false}
                                        isReadonly={true}
                                    />
                                </MacroPropContainerKG>
                            </AntrenamentPropContainer>
                        </MacroContainer>
                        <Spacer size={10} />
                        <MacroContainer>
                            <MacroPropContainer>
                                <InputForScale
                                    label={"Grasimi Total"}
                                    icon={"peanut"}
                                    value={fatTotal.toFixed(0).toString()}
                                    editable={false}
                                    isReadonly={true}
                                />
                            </MacroPropContainer>
                            <Spacer size={5} />
                            <AntrenamentPropContainer>
                                <MacroPropContainerKG>
                                    <InputForScale
                                        label={"Grăsimi / Kg"}
                                        icon={"peanut-outline"}
                                        value={fatPerKg}
                                        editable={false}
                                        isReadonly={true}
                                    />
                                </MacroPropContainerKG>
                            </AntrenamentPropContainer>
                        </MacroContainer>
                        <Spacer size={10} />
                        <MacroContainer>
                            <MacroPropContainer>
                                <InputForScale
                                    label={"Carbohidrati Total"}
                                    icon={"bread-slice"}
                                    value={carbsTotal.toFixed(0).toString()}
                                    editable={false}
                                    isReadonly={true}
                                />
                            </MacroPropContainer>
                            <Spacer size={5} />
                            <AntrenamentPropContainer>
                                <MacroPropContainerKG>
                                    <InputForScale
                                        label={"Carbohidrați / Kg"}
                                        icon={"bread-slice-outline"}
                                        value={carbsPerKg}
                                        editable={false}
                                        isReadonly={true}
                                    />
                                </MacroPropContainerKG>
                            </AntrenamentPropContainer>
                        </MacroContainer>
                        <Spacer size={20} />
                        <Button title={"Sa creem un plan alimentar dupa caloriile si macronutrientii de mai sus"} onPress={() =>
                            navigation.navigate("DailyFoodDiaryScreen", {
                                calories: MBN,
                                protein: proteinTotal,
                                fat: fatTotal,
                                carbs: carbsTotal
                            })
                        }
                        ></Button>
                    </>
                )}
                
                {/* Afișare cu tabs când există antrenament */}
                {showTabs && (
                    <>
                        <Spacer size={20}></Spacer>
                        <Tab
                            selected={selectedTab}
                            setSelected={setSelectedTab}
                            tab1="Calorii"
                            tab2="Calorii fara sport"
                        />
                        {selectedTab === 0 && (
                            <>
                                <Spacer size={20} />
                                <InputForScale
                                    label={"Calorii"}
                                    icon={"battery-high"}
                                    value={MBN.toFixed(0).toString()}
                                    editable={false}
                                    isReadonly={true}
                                />
                                <Spacer size={10} />
                                <MacroContainer>
                                    <MacroPropContainer>
                                        <InputForScale
                                            label={"Proteine Total"}
                                            icon={"egg"}
                                            value={proteinTotal.toFixed(0).toString()}
                                            editable={false}
                                            isReadonly={true}
                                        />
                                    </MacroPropContainer>
                                    <Spacer size={5} />
                                    <AntrenamentPropContainer>
                                        <MacroPropContainerKG>
                                            <InputForScale
                                                label={"Proteine / Kg"}
                                                icon={"egg-outline"}
                                                value={proteinPerKg}
                                                editable={false}
                                                isReadonly={true}
                                            />
                                        </MacroPropContainerKG>
                                    </AntrenamentPropContainer>
                                </MacroContainer>
                                <Spacer size={10} />
                                <MacroContainer>
                                    <MacroPropContainer>
                                        <InputForScale
                                            label={"Grasimi Total"}
                                            icon={"peanut"}
                                            value={fatTotal.toFixed(0).toString()}
                                            editable={false}
                                            isReadonly={true}
                                        />
                                    </MacroPropContainer>
                                    <Spacer size={5} />
                                    <AntrenamentPropContainer>
                                        <MacroPropContainerKG>
                                            <InputForScale
                                                label={"Grăsimi / Kg"}
                                                icon={"peanut-outline"}
                                                value={fatPerKg}
                                                editable={false}
                                                isReadonly={true}
                                            />
                                        </MacroPropContainerKG>
                                    </AntrenamentPropContainer>
                                </MacroContainer>
                                <Spacer size={10} />
                                <MacroContainer>
                                    <MacroPropContainer>
                                        <InputForScale
                                            label={"Carbohidrati Total"}
                                            icon={"bread-slice"}
                                            value={carbsTotal.toFixed(0).toString()}
                                            editable={false}
                                            isReadonly={true}
                                        />
                                    </MacroPropContainer>
                                    <Spacer size={5} />
                                    <AntrenamentPropContainer>
                                        <MacroPropContainerKG>
                                            <InputForScale
                                                label={"Carbohidrați / Kg"}
                                                icon={"bread-slice-outline"}
                                                value={carbsPerKg}
                                                editable={false}
                                                isReadonly={true}
                                            />
                                        </MacroPropContainerKG>
                                    </AntrenamentPropContainer>
                                </MacroContainer>
                                <Spacer size={20} />
                                <Button title={"Sa creem un plan alimentar dupa caloriile si macronutrientii de mai sus"} onPress={() =>
                                    navigation.navigate("DailyFoodDiaryScreen", {
                                        calories: MBN,
                                        protein: proteinTotal,
                                        fat: fatTotal,
                                        carbs: carbsTotal
                                    })
                                }
                                ></Button>
                            </>
                        )}

                        {selectedTab === 1 && (
                            <>
                                <Spacer size={20} />
                                <InputForScale
                                    label={"Calorii pentru ziua fara antrenament"}
                                    icon={"battery-high"}
                                    value={MBNNoTraining.toFixed(0).toString()}
                                    editable={false}
                                    isReadonly={true}
                                />
                                <Spacer size={10} />
                                <MacroContainer>
                                    <MacroPropContainer>
                                        <InputForScale
                                            label={"Proteine Total"}
                                            icon={"egg"}
                                            value={proteinTotal.toFixed(0).toString()}
                                            editable={false}
                                            isReadonly={true}
                                        />
                                    </MacroPropContainer>
                                    <Spacer size={5} />
                                    <AntrenamentPropContainer>
                                        <MacroPropContainerKG>
                                            <InputForScale
                                                label={"Proteine / Kg"}
                                                icon={"egg-outline"}
                                                value={proteinPerKg}
                                                editable={false}
                                                isReadonly={true}
                                            />
                                        </MacroPropContainerKG>
                                    </AntrenamentPropContainer>
                                </MacroContainer>
                                <Spacer size={10} />
                                <MacroContainer>
                                    <MacroPropContainer>
                                        <InputForScale
                                            label={"Grasimi Total"}
                                            icon={"peanut"}
                                            value={fatTotal.toFixed(0).toString()}
                                            editable={false}
                                            isReadonly={true}
                                        />
                                    </MacroPropContainer>
                                    <Spacer size={5} />
                                    <AntrenamentPropContainer>
                                        <MacroPropContainerKG>
                                            <InputForScale
                                                label={"Grăsimi / Kg"}
                                                icon={"peanut-outline"}
                                                value={fatPerKg}
                                                editable={false}
                                                isReadonly={true}
                                            />
                                        </MacroPropContainerKG>
                                    </AntrenamentPropContainer>
                                </MacroContainer>
                                <Spacer size={10} />
                                <MacroContainer>
                                    <MacroPropContainer>
                                        <InputForScale
                                            label={"Carbohidrati Total"}
                                            icon={"bread-slice"}
                                            value={carbsTotalNoTraining.toFixed(0).toString()}
                                            editable={false}
                                            isReadonly={true}
                                        />
                                    </MacroPropContainer>
                                    <Spacer size={5} />
                                    <AntrenamentPropContainer>
                                        <MacroPropContainerKG>
                                            <InputForScale
                                                label={"Carbohidrați / Kg"}
                                                icon={"bread-slice-outline"}
                                                value={(carbsTotalNoTraining / parseFloat(weight)).toFixed(1).toString()}
                                                editable={false}
                                                isReadonly={true}
                                            />
                                        </MacroPropContainerKG>
                                    </AntrenamentPropContainer>
                                </MacroContainer>
                                <Spacer size={20} />
                                <Button title={"Sa creem un plan alimentar dupa caloriile si macronutrientii de mai sus"} onPress={() =>
                                    navigation.navigate("DailyFoodDiaryScreen", {
                                        calories: MBNNoTraining,
                                        protein: proteinTotal,
                                        fat: fatTotal,
                                        carbs: carbsTotalNoTraining
                                    })
                                }
                                ></Button>
                            </>
                        )}
                    </>
                )}

            </ScrollView>
        </Container>
    );
};

const Container = styled(SafeAreaView)`
    flex: 1;
    margin: 25px;
`;

const MacroContainer = styled(View)`
    flex-direction: row;
`;

const MacroPropContainer = styled(View)`
    flex-direction: column;
    justify-content: center;
    flex: 1;
`;
const MacroPropContainerKG = styled(View)`
    flex-direction: column;
    justify-content: center;
    flex: 1;
    width: 150px;
`;

const AgeContainer = styled(View)`
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
`;

const AgeInputWrapper = styled(View)`
    flex: ${({ fullWidth }) => (fullWidth ? 1 : 0.5)};
    margin-right: ${({ fullWidth }) => (fullWidth ? 0 : "10px")};
`;

const AdditionalInputWrapper = styled(View)`
    flex: 1;
    margin-left: 10px;
`;

const ReadonlyInputWrapper = styled(View)`
    flex: 1;
`;

const ContainerModal = styled(View)`
   margin: 25px
`;

const GenderContainer = styled(View)`
    flex-direction: row;
    justify-content: space-between;
`;

const IconTextWrapper = styled(View)`
    flex-direction: row;
    align-items: center;
`;

const AntrenamentContainer = styled(View)`
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
`;

const AntrenamentPropContainer = styled(View)`
    flex-direction: column;
    justify-content: center;
`;

const DropdownPercentageContainer = styled(View)`
    flex-direction: row;
`;

const DropdownWrapper = styled(View)`
    flex: ${({ dropdownOnly }) => (dropdownOnly ? 1 : 0.5)};
`;

const PercentageWrapper = styled(View)`
    flex: 0.5;
    margin-left: 10px;
`;

const GenderOption = styled(TouchableOpacity)`
    flex: 1;
    padding: 15px;
    align-items: center;
    border-width: 2px;
    border-color: ${({ selected }) => (selected ? THEME.third : THEME.primary)};
    background-color: ${({ selected }) => (selected ? THEME.forth : THEME.primary)};
    border-radius: ${THEME.borderRadius};
`;

const GenderText = styled(Text)`
    font-size: 16px;
    color: ${({ selected }) => (selected ? THEME.light : THEME.text)};
`;

export default HomeScreen;
