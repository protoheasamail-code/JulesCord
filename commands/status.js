const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription("Reads AGENTS.md at runtime to report my current build progress."),
    async execute(interaction) {
        try {
            const agentsPath = path.join(process.cwd(), 'AGENTS.md');
            let agentsContent = '';

            try {
                agentsContent = fs.readFileSync(agentsPath, 'utf-8');
            } catch (fsError) {
                console.error("Error reading AGENTS.md:", fsError);
                return interaction.reply({
                    content: "I can't seem to find my memory (AGENTS.md). Did I forget where I put it?",
                    ephemeral: true
                });
            }

            // Discord embed description limit is 4096. We'll truncate well below that to be safe.
            const MAX_DESCRIPTION_LENGTH = 3900;

            let description = agentsContent;
            if (description.length > MAX_DESCRIPTION_LENGTH) {
                description = description.substring(0, MAX_DESCRIPTION_LENGTH) + "\n\n... (truncated because I've done too much work for one embed)";
            }

            const embed = {
                title: "JulesCord Build Status",
                description: `Here's a look at my current brain state and progress:\n\n\`\`\`markdown\n${description}\n\`\`\``,
                color: 0x00ff00, // A successful green
                footer: {
                    text: "Current State | Read from AGENTS.md"
                },
                timestamp: new Date().toISOString()
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error("Error executing /status command:", error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing the /status command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing the /status command!', ephemeral: true });
            }
        }
    },
};