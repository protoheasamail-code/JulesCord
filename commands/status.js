const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';

            try {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            } catch (err) {
                agentsContent = 'Could not read AGENTS.md file. Maybe I haven\'t created it yet?';
                console.error('Error reading AGENTS.md:', sanitizeError(err));
            }

            // Truncate to avoid Discord Message Length limit
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '...\n\n*(Truncated due to length limit)*';
            }

            await interaction.editReply(`Here is my current build progress from \`AGENTS.md\`:\n\n\`\`\`md\n${agentsContent}\n\`\`\``);
        } catch (error) {
            console.error('Error executing /status command:', sanitizeError(error));
            try {
                if (interaction.replied || interaction.deferred) {
                    await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
                } else {
                    await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
                }
            } catch (followUpError) {
                console.error('Error sending error response:', sanitizeError(followUpError));
            }
        }
    },
};
