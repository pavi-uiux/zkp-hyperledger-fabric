pragma circom 2.2.2;

template Square() {
    signal input a;
    signal output b;

    b <== a * a;
}

component main = Square();
