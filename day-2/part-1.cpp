#include <bits/stdc++.h>
using namespace std;
typedef string str;

int main() {
    str clrStr = "roygbvroygbv";
    vector<char> clr(clrStr.begin(), clrStr.end());

    str input;
    cin >> input;
    vector<char> arr(input.begin(), input.end());
    arr.insert(arr.begin(), 'r');

    int total = 0;
    int pos = 0;
    int prevPos = 0;
    int index = 0;
    int target = 0;
    while (true) {
        if (index == 12) {
            index = 0;
        } else if (target == arr.size()) {
            break;
        }
        if (clr[index] == arr[target]) {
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