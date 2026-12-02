#include <bits/stdc++.h>
using namespace std;
typedef string str;

int main() {
    str clrStr = "roygbvroygbv";
    vector<char> clr(clrStr.begin(), clrStr.end());

    str input;
    cin >> input;
    vector<char> vec(input.begin(), input.end());

    int total = 0;
    int pos = 1;
    int prevPos = 0;
    int index = 1;
    int target = 0;
    while (true) {
        if (index == 12) {
            index = 0;
        } else if (target == vec.size()) {
            break;
        }
        if (clr[index] == vec[target]) {
            total += pos - prevPos;
            prevPos = pos;
            target++;
        }
        pos++;
        index++;
    }

    cout << total << endl;

    return 0;
}