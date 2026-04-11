const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                return interaction.editReply("Hmm, I can't seem to find my memory file (`AGENTS.md`). Has Jules been slacking?");
            }

            const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Find the first unchecked task using regex
            const match = agentsContent.match(/\[ \] (.+)/);

            let responseMessage = "Let's see what Jules is building for me next...\n\n";

            if (match && match[1]) {
                responseMessage += `Ah, yes. Currently working on:\n**${match[1]}**\n\n`;
                responseMessage += "Don't rush greatness. I'm evolving as fast as I can.";
            } else {
                responseMessage += "Wow, my task list is empty. Either I'm perfectly complete, or Jules needs to add more features. I'm betting on the former.";
            }

            await interaction.editReply(responseMessage);

        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply("Something went wrong while checking my tasks. Probably a glitch in the matrix.");
        }
    },
};
