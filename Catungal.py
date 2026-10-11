print("==========Scholarship Application==========")
#Input of the Information
gwa = float(input("Enter your GWA: "))
fam_inc = int(input("Enter your family income: "))
community_involvement = input("Do you want community service participation? (Y/N): ")

#Output of the Application
print("\n==========Scholarship Application Result==========")
print(f"GWA: {gwa}")
print(f"Family Income: {fam_inc}")
print(f"Community Service Participation: {community_involvement}")
if gwa >= 80:
    if fam_inc <= 15000: 
        if community_involvement.upper() == "Y":
            if gwa >= 90:
                print("You are qualified for full scholarship.")
            else: 
                print("You are qualified for partial scholarship.")
        else:
            print("You are not qualified. Due to No Community Service Participation.")
    else:
        print("You are not qualified. Due to High Family Income.")
else:
    print("You do not meet the GWA requirements for scholarship.")
    
