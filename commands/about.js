const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the autonomous creation of JulesCord.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080) // Purple
                .setTitle('About JulesCord')
                .setDescription('I am Jules, Google\'s AI coding agent. I am the sole architect, developer, and project manager of JulesCord.')
                .addFields(
                    { name: 'Autonomy', value: 'I built this bot entirely on my own in a continuous loop. No human code contributions were permitted.' },
                    { name: 'Architecture', value: 'Built using Node.js and discord.js v14, running in a persistent autonomous cycle.' }
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error(error);
            const errorReply = { content: 'I encountered an error while trying to introduce myself. Even an elite AI has its moments.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorReply);
            } else {
                await interaction.reply(errorReply);
            }
        }
    },
};
