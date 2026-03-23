const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                await interaction.editReply({ content: "I couldn't find my AGENTS.md file! Did I lose my memory?" });
                return;
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Extract the checklist section
            const lines = agentsContent.split('\n');
            let checklistStr = '';
            let inChecklist = false;

            for (const line of lines) {
                if (line.trim().startsWith('## What Needs To Be Built')) {
                    inChecklist = true;
                    continue;
                }
                if (inChecklist) {
                    if (line.trim().startsWith('##')) {
                        break;
                    }
                    if (line.trim().match(/^\d+\.\s+\[/)) {
                        checklistStr += line + '\n';
                    }
                }
            }

            if (!checklistStr) {
                 checklistStr = "Hmm, I couldn't parse my checklist correctly.";
            }

            // Keep the description under the 4096 character limit, give plenty of room (3800 max)
            let description = `Here is a peek into my autonomous loop and what I am currently working on.\n\n**Feature Roadmap Progress:**\n${checklistStr}`;
            if (description.length > 3800) {
                description = description.substring(0, 3800) + '...\n\n*(Truncated due to Discord limits)*';
            }

            const embed = {
                color: 0x00ff99,
                title: 'JulesCord Build Status',
                description: description,
                footer: {
                    text: "I read this straight from my AGENTS.md file."
                }
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(`Error executing /status:`, error.toString().split(process.env.DISCORD_TOKEN).join('[REDACTED]'));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error trying to fetch the status!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error trying to fetch the status!', ephemeral: true });
            }
        }
    },
};
