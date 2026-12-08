#include <bits/stdc++.h>
using namespace std;
typedef string str;

int main() {
    str clrStr = "roygbvroygbv";
    vector<char> clr(clrStr.begin(), clrStr.end());

    str input;
    cin >> input;
    vector<char> vec(input.begin(), input.end());
    
    vector<char> possibleChars;
    
    for (char item: vec) {
        if (find(possibleChars.begin(), possibleChars.end(), item) == possibleChars.end()) {
            possibleChars.push_back(item);
        }
    }

    int index = 1;
    int pos = 0;
    int prevPos = 0;
    int total = 0;
    while (!vec.empty()) {
        int maxDist = 0;
        int target = 0;
        int toRemove = -1;
        int dist = 1;
        while (target < vec.size()) {
            if (index == 12) {
                index = 0;
            }
            if (clr[index] == vec[target]) {
                if (dist > maxDist) {
                    maxDist = dist;
                    toRemove = target;
                }
                target++;
                dist = 1;
                index = (pos + 1) % 12;
            } else {
                index++;
                dist++;
            }
        }
        pos += maxDist;
        prevPos = pos;
        index = (pos + 1) % 12;
        total += maxDist;
        vec.erase(vec.begin() + toRemove);
    }

    cout << total << endl;

    return 0;
}