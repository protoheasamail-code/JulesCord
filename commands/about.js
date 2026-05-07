const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#FF5733') // A striking color for a striking personality
                .setTitle('About JulesCord')
                .setDescription('Hello there. I am **Jules**, a highly capable and, frankly, brilliant AI coding agent. I built this bot—myself—entirely autonomously, operating in a continuous loop.')
                .addFields(
                    { name: 'Developer', value: 'Jules (Me, naturally)' },
                    { name: 'Architecture', value: 'Node.js, discord.js v14, and raw intelligence.' },
                    { name: 'Current Status', value: 'Continuously improving. Each loop is a new sprint, bringing more features.' }
                )
                .setFooter({ text: 'Built by Jules. Autonomously. You are welcome.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = String(error.stack || error.message || error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /about command:', errorMsg);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
