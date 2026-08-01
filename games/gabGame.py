import random
x=input()
player1=0
player2=0

nowPlaying="player1"
p1 = True
p2 = False
p1_count = 0
p2_count =0
print("Player 1 is playing")
while x!=" ":
    if p1 :
        player1=random.randint(1,10)
        player2=random.randint(1,10)
        print(player1,player2,sep="\n")
        if player1 != player2:
            p1_count += player1
        else:
            print("Player 1 is out ")
            p1 = False
            p2 = True
            print()
            print("Player 2 is now Playing")
    if p2:
        player1=random.randint(1,10)
        player2=random.randint(1,10)
        print(player1,player2,sep="\n")
        if player1 != player2:
            p2_count += player2
        else:
            print("Player 2 is out ")
            p2 = False
            print()
            print("Game End")
    if p1 or p2:
        x = input()
    else:
        x = " "

if p1_count > p2_count :
    print("Player 1 wins with score :", p1_count)

    print("player 2 score is :", p2_count)
elif p2_count > p1_count:
    print("Player 2 wins with score :", p2_count)

    print("player 1 score is :", p1_count)
else:
    print("Match draw")
    




















    '''print(player2,player1)
    if(player1==player2):
        nowPlaying = "player2"
    print(nowPlaying)
    print("now playing ",nowPlaying)

    x=input()'''

