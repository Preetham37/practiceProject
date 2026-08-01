import random
player2=0
player1=0

p1=True

p1_score=0
p2_score=0
count=0
x=input()

if p1:
    print("player 1 is playing")
else:
    print("player 2 is playing")

while x!=" ":
    player1=(random.randint(1,10))
    player2=(random.randint(1,10))

    if p1:
        if(player2!=player1):
            p1_score += player1
            x = input()
            print("\nplayer 2 ball is :",player2)
            print("player 1 shot is :",player1)
        else:
            print("\nplayer 2 ball is :",player2)
            print("player 1 shot is :",player1)
            p1=False
            print("\n\nplayer 1 loos the game")
            print("player 2 is playing now \n")
            x = input()
    else :
        if(player2!=player1):
            p2_score+=player2
            x = input()
            print("\nplayer 1 ball is :",player1)
            print("player 2 shot is :",player2)


        else:
            print("\nplayer 1 ball is :",player1)
            print("player 2 shot is :",player2)
            p1=True
            x=" "
            print("player 2 looses")
    print("\nplayer 1 score is : ",p1_score)
    print("player 2 score is : ",p2_score)
         
if p1_score > p2_score:
    print("player 1 wins with score : ",p1_score)
    print("player 2 score is : " ,p2_score)
elif p2_score>p1_score:
    print("player 2 wins with score : ",p2_score)
    print("player 1 score is : ",p1_score)

    
